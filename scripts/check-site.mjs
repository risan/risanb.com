#!/usr/bin/env node
/**
 * Verify a built Astro site: every expected page exists, every internal link
 * resolves, and the migration's redirect map actually covers the URLs search
 * engines already know about.
 *
 *   node scripts/check-site.mjs [distDir]
 *
 * Exits non-zero listing every problem found, not just the first.
 */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOLBOXES } from '../src/lib/libraries.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, process.argv[2] ?? 'dist');
const SITE = 'https://risanb.com';

/** Pages that must exist for the site to be shippable. */
const REQUIRED = [
  'index.html',
  '404.html',
  'about/index.html',
  'posts/index.html',
  'categories/index.html',
  'tags/index.html',
  'vibes/index.html',
  'tools/index.html',
  'rss.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'favicon.svg',
  'search.json',
  'robots.txt',
  '_redirects',
];

/** What each kind of structured data can't do without. */
const REQUIRED_FACTS = {
  BlogPosting: ['headline', 'description', 'datePublished', 'dateModified', 'author'],
  BreadcrumbList: ['itemListElement'],
  ProfilePage: ['mainEntity'],
  WebSite: ['name', 'url'],
};

/** Schemes and fragments we never resolve against the filesystem. */
const SKIP = /^(?:[a-z]+:|\/\/|#|$)/i;

/**
 * Hosts a link is allowed to leave for. The blog half of the site lives on its
 * own domain after the split, so post bodies legitimately link out to it.
 */
const EXTERNAL_HOSTS = ['blog.risanb.com'];

const problems = [];

async function walk(dir) {
  const out = [];

  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);

    if (entry.isDirectory()) {
      out.push(...(await walk(full)));
    } else {
      out.push(full);
    }
  }

  return out;
}

/** Map a site-absolute URL path to the file that should satisfy it. */
function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const candidates = [
    join(DIST, clean),
    join(DIST, clean, 'index.html'),
    join(DIST, `${clean}.html`),
  ];

  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

for (const required of REQUIRED) {
  if (!existsSync(join(DIST, required))) {
    problems.push(`missing required file: ${required}`);
  }
}

// Every project has its page and is in the search, with its text but without the styles of its demos.
const searchEntries = existsSync(join(DIST, 'search.json')) ? JSON.parse(readFileSync(join(DIST, 'search.json'), 'utf8')) : [];
const projects = (await readdir(join(ROOT, 'content/vibes'), { withFileTypes: true })).filter((entry) => entry.isDirectory());

// The featured projects are at the top of /vibes/ and on the homepage, in the order of their numbers.
const featured = projects
  .map(({ name }) => ({
    name,
    place: Number(readFileSync(join(ROOT, 'content/vibes', name, 'index.md'), 'utf8').match(/^featured: (\d+)$/m)?.[1]),
  }))
  .filter(({ place }) => place)
  .sort((a, b) => a.place - b.place)
  .map(({ name }) => name)
  .join(', ');

for (const page of ['index.html', 'vibes/index.html']) {
  const grid = readFileSync(join(DIST, page), 'utf8').match(/<ul class="vibe-grid[\s\S]*?<\/ul>/)?.[0] ?? '';
  const rows = grid.startsWith('<ul class="vibe-grid large"');

  if (rows !== (page === 'vibes/index.html')) {
    problems.push(`${page}: the three rows of featured projects belong to /vibes/ only`);
  }

  const shown = [...grid.matchAll(/<h3[^>]*>\s*<a href="\/vibes\/([^/"]+)\//g)].map(([, name]) => name).join(', ');

  if (shown !== featured) {
    problems.push(`${page}: features ${shown || 'nothing'}, not ${featured}`);
  }
}

// /tools/ links to each of the five sites and to every tool that the list names.
const toolsPath = join(DIST, 'tools/index.html');
const toolsHtml = existsSync(toolsPath) ? readFileSync(toolsPath, 'utf8') : '';

for (const { url, all, tools } of TOOLBOXES) {
  for (const path of ['', all, ...tools.map(([, path]) => path)]) {
    if (!toolsHtml.includes(`href="${url}${path}"`)) {
      problems.push(`tools/index.html: no link to ${url}${path}`);
    }
  }
}

if (!/<footer[\s\S]*href="\/tools\/"[\s\S]*<\/footer>/.test(toolsHtml)) {
  problems.push('tools/index.html: the footer has no link to /tools/');
}

for (const { name } of projects) {
  const page = join(DIST, 'vibes', name, 'index.html');
  const entry = searchEntries.find(({ url }) => url === `/vibes/${name}/`);

  if (!existsSync(page)) {
    problems.push(`content/vibes/${name}: no page`);
    continue;
  }

  const markup = readFileSync(page, 'utf8');
  const source = readFileSync(join(ROOT, 'content/vibes', name, 'index.md'), 'utf8');
  const field = (key) => source.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1];
  const video = markup.match(/<video data-src="([^"]+)"/)?.[1];
  const closing = markup.match(/<div class="call"[\s\S]*?<a href="([^"]+)"/)?.[1];

  if (!existsSync(join(ROOT, 'content/vibes', name, 'demo.ts')) || !/class="demo" id="demo-/.test(markup)) {
    problems.push(`vibes/${name}/index.html: no demo`);
  }

  if (!video || !resolves(video)) {
    problems.push(`vibes/${name}/index.html: no moving cover`);
  }

  if (!closing || closing !== field('url')) {
    problems.push(`vibes/${name}/index.html: does not end with a link to ${field('url')}`);
  }

  if (!field('repo') && markup.includes('Source on GitHub')) {
    problems.push(`vibes/${name}/index.html: links to a repository that index.md does not name`);
  }

  if (!entry) {
    problems.push(`search.json: no entry for vibes/${name}`);
  } else if (/#demo-|@font-face/.test(entry.text)) {
    problems.push(`search.json: the styles of a demo are in the text of vibes/${name}`);
  } else if (!entry.text.includes(field('call').slice(0, 20))) {
    problems.push(`search.json: the last words of vibes/${name} are missing`);
  }
}

// This tutorial writes about <style> tags. A filter for them once removed everything between two of them.
const styleTutorial = searchEntries.find(({ url }) => url.includes('vue-tutorial-building-real-apps'));

if (!styleTutorial?.text.includes('Scoped Style')) {
  problems.push('search.json: the text between two <style> tags of the Vue tutorial is missing');
}

const files = (await walk(DIST)).filter((f) => f.endsWith('.html'));

// ---------------------------------------------------------------- links -----
let linkCount = 0;
let copyButtonCount = 0;
/** Every title and description for search results, and the page that has it. */
const searchTexts = new Map();
/** The address of every page that search engines may show, and the date of its last change if it says one. */
const indexable = new Map();

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const page = relative(DIST, file);

  // Only the 404 page reports a missing page; every other page counts a view.
  const trackers = html.match(/<script[^>]*\bdata-site=[^>]*>/g) ?? [];
  const isNotFound = page === '404.html';
  const expected = `<script async src="https://patrol.risanb.com/script.js" data-site="risanb.com"${isNotFound ? ' data-auto="false" data-missing' : ''}>`;

  if (trackers.join('\n') !== expected) {
    problems.push(`${page}: expected the analytics script ${expected}, got: ${trackers.join(' ') || '(none)'}`);
  }

  // The tracker counts views under this name, and the counters of the page ask for it.
  const slugs = [...html.matchAll(/<meta name="pagepatrol:slug" content="([^"]*)"/g)].map(([, slug]) => slug);

  for (const [widget, slug] of html.matchAll(/<[^>]*class="(?:love-counter-widget|post-views)[^>]*data-slug="([^"]*)"/g)) {
    if (slugs.length !== 1 || slugs[0] !== slug) {
      problems.push(`${page}: the counter ${widget} does not fit the tracker's slug: ${slugs.join(', ') || '(none)'}`);
    }
  }

  // An update of expressive-code can change its markup, and then PagePatrol would stop counting without an error.
  for (const [button] of html.matchAll(/<button title="Copy to clipboard"(?:[^>"]|"[^"]*")*>/g)) {
    copyButtonCount += 1;

    if (!button.includes('data-pagepatrol-click="Copy code"')) {
      problems.push(`${page}: a copy button without a name for PagePatrol`);
    }
  }

  // Social images are absolute URLs in `content`, which the link check below does not read.
  const socialImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];

  if (
    !socialImage?.startsWith(`${SITE}/`) || !resolves(socialImage.slice(SITE.length))
  ) {
    problems.push(`${page}: broken social image -> ${socialImage ?? '(none)'}`);
  }

  for (const [name, pattern] of [
    ['title', /<title>([^<]+)<\/title>/],
    ['description', /<meta name="description" content="([^"]+)"/],
  ]) {
    const text = html.match(pattern)?.[1];

    if (!text || searchTexts.has(text)) {
      problems.push(`${page}: ${text ? `the same ${name} as ${searchTexts.get(text)}` : `no ${name}`}`);
    }

    searchTexts.set(text, page);
  }

  // The structured data that each kind of page must have.
  const facts = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
  const isPost = /^posts\/.+\/index\.html$/.test(page);
  const isProject = /^vibes\/.+\/index\.html$/.test(page);
  const expectedTypes =
    { 'index.html': 'WebSite', 'about/index.html': 'ProfilePage', 'tools/index.html': 'BreadcrumbList' }[page] ??
    (isPost ? 'BlogPosting, BreadcrumbList' : isProject ? 'BreadcrumbList' : '');
  const types = facts.map((fact) => fact['@type']).join(', ');

  if (types !== expectedTypes) {
    problems.push(`${page}: structured data is ${types || 'missing'}, not ${expectedTypes || 'expected here'}`);
  }

  for (const fact of facts) {
    const empty = (REQUIRED_FACTS[fact['@type']] ?? []).filter((key) => !fact[key]?.length && !fact[key]?.name);

    if (empty.length > 0) {
      problems.push(`${page}: ${fact['@type']} has no ${empty.join(', ')}`);
    }
  }

  const hidden = /<meta[^>]*name="robots"[^>]*noindex/.test(html);
  const isTag = /^tags\/.+\/index\.html$/.test(page);
  const isThinTag = isTag && (html.match(/<ul class="entry-list[\s\S]*?<\/ul>/)?.[0].match(/<li/g) ?? []).length < 3;

  if (hidden !== (isNotFound || isThinTag)) {
    problems.push(`${page}: ${hidden ? 'has noindex, but belongs in search results' : 'needs noindex'}`);
  }

  if (!hidden) {
    indexable.set(`${SITE}/${page.replace(/index\.html$/, '')}`, facts[0]?.dateModified);
  }

  for (const [, attr, rawValue] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
    const value = rawValue.trim();

    if (SKIP.test(value)) {
      continue;
    }

    if (/^https?:\/\//i.test(value)) {
      const host = new URL(value).host;

      if (!EXTERNAL_HOSTS.includes(host) && !host.endsWith('risanb.com')) {
        problems.push(`${page}: unexpected external ${attr} -> ${value}`);
      }

      continue;
    }

    if (!value.startsWith('/')) {
      continue;
    }

    linkCount += 1;

    if (!resolves(value)) {
      problems.push(`${page}: broken ${attr} -> ${value}`);
    }
  }
}

if (copyButtonCount === 0) {
  problems.push('no copy button found: the check for the PagePatrol names no longer fits the markup');
}

// ----------------------------------------------------------------- feeds ----
/** Every URL the RSS feed and the sitemaps publish must be a page the build serves. */
let feedUrlCount = 0;

for (const feed of ['rss.xml', 'sitemap-0.xml']) {
  const feedPath = join(DIST, feed);

  if (!existsSync(feedPath)) {
    problems.push(`missing feed file: ${feed}`);

    continue;
  }

  const xml = readFileSync(feedPath, 'utf8');

  for (const [, url] of xml.matchAll(/<(?:link|loc)>([^<]+)<\/(?:link|loc)>/g)) {
    feedUrlCount += 1;

    if (!url.startsWith(SITE)) {
      problems.push(`${feed}: URL outside ${SITE} -> ${url}`);
    } else if (!resolves(url.slice(SITE.length) || '/')) {
      problems.push(`${feed}: URL does not resolve -> ${url}`);
    }
  }
}

// The sitemap has every page that search engines may show, and the date of the last change of each post.
const sitemapPath = join(DIST, 'sitemap-0.xml');
const sitemapXml = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
const sitemap = new Map(
  [...sitemapXml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map(
    ([, url, lastmod]) => [url, lastmod],
  ),
);

for (const url of new Set([...indexable.keys(), ...sitemap.keys()])) {
  if (!indexable.has(url) || !sitemap.has(url)) {
    problems.push(`sitemap-0.xml: ${sitemap.has(url) ? 'has a page with noindex' : 'misses a page'} -> ${url}`);
  } else if (indexable.get(url) !== sitemap.get(url)) {
    problems.push(`sitemap-0.xml: the date of ${url} is ${sitemap.get(url)}, not ${indexable.get(url)}`);
  }
}

// ------------------------------------------------------------- redirects ----
/**
 * Parse static/_redirects. Rules are `from  to  status`, '#' comments allowed,
 * and a trailing '*' in `from` is a splat. The status must be stated: omitting
 * it makes Cloudflare and Netlify serve a 302, which does not carry ranking.
 */
const redirectsPath = join(DIST, '_redirects');
const redirectRules = [];

if (existsSync(redirectsPath)) {
  const lines = readFileSync(redirectsPath, 'utf8').split('\n');

  lines.forEach((line, index) => {
    const at = `_redirects:${index + 1}`;
    const text = line.trim();

    if (!text || text.startsWith('#')) {
      return;
    }

    const [from, to, status] = text.split(/\s+/);

    if (!from || !to) {
      problems.push(`${at}: expected "<from> <to> <status>", got: ${text}`);

      return;
    }

    if (!from.startsWith('/')) {
      problems.push(`${at}: source must be site-absolute, got: ${from}`);
    }

    if (!to.startsWith('/') && !/^https:\/\//.test(to)) {
      problems.push(`${at}: destination must be absolute https or site-absolute, got: ${to}`);
    }

    if (status !== '301') {
      problems.push(
        `${at}: status must be an explicit 301 (a 302 loses ranking), got: ${status ?? '(omitted)'}`,
      );
    }

    redirectRules.push({ from, to, status });
  });
}

/** Does a legacy path fall under a rule's source? */
function matchesRule(path, from) {
  if (!from.includes('*')) {
    return path === from;
  }

  const [prefix, suffix = ''] = from.split('*');

  return path.startsWith(prefix) && path.endsWith(suffix);
}

// A non-wildcard rule must not point at a path the build actually serves, or
// hosting would hijack a real page.
for (const { from } of redirectRules) {
  if (!from.includes('*') && resolves(from)) {
    problems.push(`_redirects: ${from} shadows a page the build serves`);
  }
}

// ---------------------------------------------------------- legacy URLs -----
/**
 * The 250 URLs in risanb.com's sitemap before the split. Each must be either
 * served by this build or covered by a redirect rule — that is the whole
 * promise of the migration.
 */
const legacyPath = join(ROOT, 'scripts', 'legacy-urls.txt');
let legacyCount = 0;

if (existsSync(legacyPath)) {
  const legacy = readFileSync(legacyPath, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  for (const path of legacy) {
    legacyCount += 1;

    if (resolves(path) || redirectRules.some((r) => matchesRule(path, r.from))) {
      continue;
    }

    problems.push(`legacy URL is neither served nor redirected: ${path}`);
  }
}

// ----------------------------------------------------------------- report ---
const missingRequired = problems.filter((p) => p.startsWith('missing required')).length;
const uncoveredLegacy = problems.filter((p) => p.startsWith('legacy URL')).length;

console.log(`pages checked      : ${files.length}`);
console.log(`internal links     : ${linkCount}`);
console.log(`feed/sitemap URLs  : ${feedUrlCount}`);
console.log(`required files     : ${REQUIRED.length - missingRequired}/${REQUIRED.length}`);
console.log(`redirect rules     : ${redirectRules.length}`);
console.log(`legacy URLs covered: ${legacyCount - uncoveredLegacy}/${legacyCount}`);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);

  for (const problem of problems) {
    console.error(`  - ${problem}`);
  }

  process.exit(1);
}

console.log('\nOK — no broken links, no shadowed pages, no orphaned legacy URLs');
