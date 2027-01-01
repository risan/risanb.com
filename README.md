# risanb.com

Risan Bagja's technical writing — code posts, notes and tutorials in English
and Indonesian.

Live at <https://risanb.com>.

## What this is

An [Astro](https://astro.build) static site with Vue islands and TypeScript.
It is half of a two-site split of what was previously a single Hugo site:

| Site | Content | Repo |
| --- | --- | --- |
| `risanb.com` | technical posts, at `/posts/<slug>/` | this repo |
| `blog.risanb.com` | everything else, at `/<slug>/` | [risan/blog.risanb.com](https://github.com/risan/blog.risanb.com) |

The two share a design system, the remark/rehype plugins in `src/lib/`, and the
search island — but own their content, builds and deploys independently.

## Requirements

Node 22.23.4 or newer (`.node-version` picks 24). npm.

`.tool-versions` is deliberately **absent**. Workers Builds detects that file and
tries to install its contents, but the build image only supports `NODE_VERSION`,
`.nvmrc` and `.node-version` — a `.tool-versions` file fails the build before it
starts with `Failed: error occurred while installing tools or dependencies`.

## Commands

```sh
npm install
npm run dev          # dev server on :4321
npm run build        # build to dist/ (no type-check; CI runs it separately)
npm run preview      # serve dist/
npm run check        # astro check + vue-tsc
npm run check:site   # verify dist/ (links, feeds, redirects, legacy URLs)
npm run check:tools  # ask the five tools sites for every address that /tools/ links to
npm run cf:deploy  # ship dist/ to Cloudflare Workers
```

`npm run build` uses `--force` because Cloudflare keeps Astro's cache between
builds. Without it, a change in a Markdown or code block plugin does not reach
posts that are already in the cache.

`npm run build` does not type-check, so a deploy build doesn't repeat what CI
already ran. Run `npm run check` before pushing; CI fails on type errors.

`npm run check:site` asserts every page exists, every internal link resolves,
the URLs in `rss.xml` and the sitemap are served, no redirect rule shadows a
real page, and — using `scripts/legacy-urls.txt` — that all 250 URLs the Hugo
site served are still served or redirected.

## Layout

```
content/posts/         the posts (markdown, page bundles and flat files)
content/vibes/         the projects at /vibes/<folder>/ (see below)
content/about/         the /about/ page
covers/                the drawn covers of Vibes, and the scripts that record them
src/content.config.ts  the `posts`, `vibes` and `about` collection schemas
src/layouts/           BaseLayout + PostLayout
src/pages/             home, /posts/, /vibes/, tags, categories, about, rss.xml, search.json
src/components/        PostList, TagCloud, counters, search modal, home widgets
src/lib/               post and date helpers, stats API client, remark/rehype plugins, Shiki theme
static/                favicon, robots.txt, img, _redirects, _headers
scripts/               check-site.mjs (post-build verification), GitHub contributions fetcher
cloudflare.config.ts         Cloudflare Workers deploy config (static assets only)
```

## Add a project to Vibes

Make a folder in `content/vibes/`. Its name is the last part of the URL.

- `index.md`: the frontmatter has the title for search results (`searchTitle`), the tagline, features, stack and cover (the
  schema in `src/content.config.ts` explains each field), the body has the story.
  Keep the body around 300 words. Whatever a picture or a demo can show needs no text.
- A feature with a `shot` becomes a step of the picture tour, the others a short list.
- `featured: <number>` puts the project at the top of `/vibes/` and on the homepage, in that order.
- The cover is a drawn or recorded scene that says one thing, not a screenshot of a table. It is
  `cover.webp` (1200 × 750) and `cover.mp4`, a silent loop of about 1.5 MB or less that starts with
  the same picture. The card is small, so text needs 40 px or more.
- Most covers are a scene in `covers/<folder>.html`, recorded with `covers/record.mjs`. The open data
  projects have the pictures of datatins.com, which the same script records from a checkout of `datatins`.
  PagePatrol, Kilat, Feather Player, Carousel Lab and Railscapes are recordings of the real website, with
  `covers/record-site.mjs`. The other tools, Stillroom and Silly Faces were recorded by hand.
- `demo.ts` is optional and loads only on that page. Its HTML is a
  `<div class="demo" id="demo-…">` in the Markdown, started with `demo()`. The helpers are in
  `src/scripts/vibes/kit.ts`, the styles in `src/styles/demo.css`.

The ideas that several projects share are in `src/lib/threads.ts`, the libraries and
toolboxes at the bottom of `/vibes/` in `src/lib/libraries.ts`. Those have no page of their own.

The toolboxes are also the list at `/tools/`. To name another tool there, add one line to `tools`
of its site in `src/lib/libraries.ts`, then run `npm run check:tools`.

## Notes on the migration

- Technical posts moved from `/code/<slug>/` to `/posts/<slug>/`; `/code/*`
  redirects there.
- `static/_redirects` sends the 143 `/blog/*` URLs plus 29 blog-only category
  and tag pages to `blog.risanb.com`, and the old Hugo feed `/index.xml` to
  `/rss.xml`. Cloudflare defaults to 302 when the status is omitted, so every
  rule states `301` explicitly — a 302 would not carry the ranking. Static
  rules are listed before the splat rule, per Cloudflare's ordering requirement.
- Astro writes to `dist/`. `publicDir` stays `static/`, as it was under Hugo.
- `src/lib/remark-hugo-shortcodes.mjs` still renders the Hugo shortcodes the
  older posts use.

## Deploy

Deployed to **Cloudflare Workers** as a static-assets-only Worker: no Worker
script, so requests are served straight from the asset store and no invocations
are billed.

```sh
npm run build
npm run cf:deploy
```

Cloudflare Workers Builds deploys every push to `main` with these settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npm run cf:deploy` |

Two things `cloudflare.config.ts` deliberately does **not** do:

- **No `entrypoint` script.** Redirects in `dist/_redirects` are applied by the
  static-assets layer and are *skipped* for any request a Worker script handles.
  Adding a Worker would silently disable the 143 `/blog/*` redirects.
- **No `runWorkerFirst`**, for the same reason.

`htmlHandling: 'auto-trailing-slash'` matches the build's `trailingSlash:
"always"` + `format: "directory"`, preserving the trailing-slash parity with
Hugo that the legacy redirect map depends on.

The custom domain (`risanb.com`) is set in `cloudflare.config.ts`.

**Cutover note:** this repo previously deployed through Cloudflare Pages with
the dashboard-configured build command `hugo --minify` and output `public`.
That configuration has to be replaced — or the Pages project retired — when
switching to the Worker, otherwise Pages keeps building Hugo and overwrites the
deploy.
