#!/usr/bin/env node
/**
 * Records the cover of a project from its real website. Needs the same programs as record.mjs:
 *
 *   node covers/record-site.mjs kilat feather-player
 *   node covers/record-site.mjs --crf 33 railscapes
 *
 * The clock of the page is ours, so each picture is exactly 1/25 second after the one before. Each part of a film fades
 * into the next one, and the end into the start. On WSL, a graphics card draws Railscapes much faster with
 * GALLIUM_DRIVER=d3d12 LD_LIBRARY_PATH=/usr/lib/wsl/lib.
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdtemp, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, normalize } from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = normalize(join(import.meta.dirname, '..'));
const FPS = 25;
const FADE = 12;
const { values, positionals } = parseArgs({ allowPositionals: true, options: { crf: { type: 'string', default: '26' } } });
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)('playwright');

const swipe = (share) => share * share * (3 - 2 * share);

/** A scene of Railscapes, with its name in large letters and without the buttons. */
const railscape = (route) => ({
  url: `https://railscapes.risanb.com/${route}/`,
  seconds: 3.4,
  width: 1200,
  init: `window.__${route === 'brusio' ? 'viaduct' : route}Debug = { noAdapt: true, tier: 'high' }`,
  style: '.top, .controls, .how-to, .board-facts, [class*=credit] { display: none !important } .scene { position: fixed !important; inset: 0 !important; height: auto !important } .board { left: 40px !important; top: auto !important; bottom: 40px !important; padding: 20px 28px !important } .board h1 { font-size: 54px !important; line-height: 1.1 !important } .board p { font-size: 32px !important; line-height: 1.3 !important }',
  ready: '.is-ready',
});

/**
 * The parts of each film. `start` is the time on the page when a part begins, in seconds. `width` is the one of the
 * window: a wide one shows more of the page. `each` runs before each picture.
 */
const SITES = {
  pagepatrol: [{ url: 'https://pagepatrol.risanb.com/', start: 2, seconds: 16 }],
  'feather-player': [{ url: 'https://feather.risanb.com/', start: 9, seconds: 16, width: 1900 }],
  kilat: [{ url: 'https://kilat.risanb.com/', start: 1, seconds: 16 }],
  carousellab: [
    {
      url: 'https://carousellab.risanb.com/',
      seconds: 9,
      width: 1280,
      // Three swipes along the carousel in the first screen, then back to its start.
      each: (page, time) => {
        const step = Math.floor(time / 2);
        const place = time < 6 ? step + swipe(Math.min(1, Math.max(0, (time % 2) - 1.1) / 0.8)) : 3 * (1 - swipe(Math.min(1, Math.max(0, time - 7) / 1.2)));

        return page.evaluate((slides) => {
          const strip = document.querySelector('.hero-strip');
          strip.style.animation = 'none';
          strip.style.transform = `translateX(${-slides * 288}px)`;
        }, place);
      },
    },
  ],
  railscapes: ['brusio', 'landwasser', 'cikubang', 'tadami', 'kleiva'].map(railscape),
};

function run(...values) {
  const { status } = spawnSync('ffmpeg', ['-v', 'error', '-y', ...values], { stdio: 'inherit' });

  if (status !== 0) {
    throw new Error(`ffmpeg failed: ${values.join(' ')}`);
  }
}

/** Writes one part, longer than it says by the time of a fade. */
async function recordPart(browser, { url, start = 0, seconds, width = 1440, init, style, ready, each }, file) {
  const page = await browser.newPage({ viewport: { width, height: Math.round(width / 1.6) } });
  // The first picture of a 3D scene can take half a minute.
  page.setDefaultTimeout(120_000);
  // A recording is not a visit.
  await page.route(/patrol\.risanb\.com\/(script|api)|cloudflareinsights/, (route) => route.abort());

  if (init) {
    await page.addInitScript(init);
  }

  await page.clock.install();
  const answer = await page.goto(url);

  if (!answer.ok()) {
    throw new Error(`${url} answers with ${answer.status()}`);
  }

  if (style) {
    await page.addStyleTag({ content: style });
  }

  if (ready) {
    await page.waitForSelector(ready);
    // What the first picture does not need loads after it.
    await page.waitForTimeout(4000);
  }

  await page.evaluate(() => document.fonts.ready);
  // The clock of the page can be ahead of ours.
  await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000));
  await page.clock.runFor(start * 1000);

  const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=1200:750:flags=lanczos', '-c:v', 'libx264', '-crf', '10', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = once(ffmpeg, 'close');

  for (let index = 0; index < seconds * FPS + FADE; index += 1) {
    await each?.(page, index / FPS);
    await page.clock.runFor(1000 / FPS);

    if (!ffmpeg.stdin.write(await page.screenshot({ type: 'jpeg', quality: 96 }))) {
      await Promise.race([once(ffmpeg.stdin, 'drain'), closed]);
    }
  }

  ffmpeg.stdin.end();
  const [status] = await closed;

  if (status !== 0) {
    throw new Error(`ffmpeg failed for ${url}`);
  }

  console.log(url);
}

async function record(name, folder) {
  const parts = SITES[name];
  const files = parts.map((_, index) => join(folder, `${name}-${index}.mp4`));

  for (const [index, part] of parts.entries()) {
    // A second 3D scene in the same browser often does not start.
    const browser = await chromium.launch({ channel: 'chromium', args: ['--use-angle=gl-egl', '--ignore-gpu-blocklist'] });

    try {
      await recordPart(browser, part, files[index]);
    } finally {
      await browser.close();
    }
  }

  const film = join(folder, `${name}.mp4`);
  const picture = join(folder, `${name}.webp`);
  const fade = FADE / FPS;
  const filters = [];
  let last = '0:v';
  let length = 0;

  for (const [index, { seconds }] of parts.entries()) {
    length += seconds;

    if (index < parts.length - 1) {
      filters.push(`[${last}][${index + 1}:v]xfade=duration=${fade}:offset=${length}[x${index}]`);
      last = `x${index}`;
    }
  }

  // The film starts after the first fade, which is then its end.
  filters.push(`[${last}]split[a][b];[a]trim=${fade},setpts=PTS-STARTPTS[body];[b]trim=0:${fade},setpts=PTS-STARTPTS[head];[body][head]xfade=duration=${fade}:offset=${length - fade},format=yuv420p[v]`);
  run(...files.flatMap((file) => ['-i', file]), '-filter_complex', filters.join(';'), '-map', '[v]', '-c:v', 'libx264', '-preset', 'slow', '-crf', values.crf, '-movflags', '+faststart', film);
  run('-i', film, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', picture);
  // Only a recording without an error replaces the one before.
  await copyFile(film, join(ROOT, 'content/vibes', name, 'cover.mp4'));
  await copyFile(picture, join(ROOT, 'content/vibes', name, 'cover.webp'));
}

const unknown = positionals.filter((name) => !SITES[name]);

if (unknown.length > 0) {
  throw new Error(`No website to record for ${unknown.join(', ')}. There is ${Object.keys(SITES).join(', ')}.`);
}

const folder = await mkdtemp(join(tmpdir(), 'covers-'));

try {
  for (const name of positionals) {
    await record(name, folder);
  }
} finally {
  await rm(folder, { recursive: true });
}
