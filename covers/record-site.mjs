#!/usr/bin/env node
/**
 * Records the cover of a project from its real website. Needs the same programs as record.mjs:
 *
 *   node covers/record-site.mjs kilat feather-player
 *
 * The clock of the page is ours, so each picture is exactly 1/25 second after the one before. The end of the film fades
 * into its start.
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdtemp, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, normalize } from 'node:path';

const ROOT = normalize(join(import.meta.dirname, '..'));
const FPS = 25;
const FADE = 12;
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)('playwright');

/** `start` is the time on the page when the film begins, in seconds. `each` runs before each picture. */
const SITES = {
  pagepatrol: { url: 'https://pagepatrol.risanb.com/', start: 2, seconds: 16 },
  'feather-player': { url: 'https://feather.risanb.com/', start: 2, seconds: 16 },
  kilat: { url: 'https://kilat.risanb.com/', start: 1, seconds: 16 },
  carousellab: { url: 'https://carousellab.risanb.com/', start: 1, seconds: 14 },
};

function run(...values) {
  const { status } = spawnSync('ffmpeg', ['-v', 'error', '-y', ...values], { stdio: 'inherit' });

  if (status !== 0) {
    throw new Error(`ffmpeg failed: ${values.join(' ')}`);
  }
}

async function record(browser, name, folder) {
  const { url, start, seconds, prepare, each, crf = '26' } = SITES[name];
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  // A recording is not a visit.
  await page.route(/patrol\.risanb\.com\/(script|api)|cloudflareinsights/, (route) => route.abort());
  await page.clock.install();
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await prepare?.(page);
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.clock.runFor(start * 1000);

  const raw = join(folder, `${name}-raw.mp4`);
  const film = join(folder, `${name}.mp4`);
  const picture = join(folder, `${name}.webp`);
  const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=1200:750:flags=lanczos', '-c:v', 'libx264', '-crf', '10', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = once(ffmpeg, 'close');

  for (let index = 0; index < seconds * FPS + FADE; index += 1) {
    await each?.(page, index / FPS);
    await page.clock.runFor(1000 / FPS);

    if (!ffmpeg.stdin.write(await page.screenshot({ type: 'jpeg', quality: 96 }))) {
      await Promise.race([once(ffmpeg.stdin, 'drain'), closed]);
    }
  }

  ffmpeg.stdin.end();
  await closed;
  await page.close();

  const fade = FADE / FPS;
  run('-i', raw, '-filter_complex', `[0:v]split[a][b];[a]trim=${fade},setpts=PTS-STARTPTS[body];[b]trim=0:${fade},setpts=PTS-STARTPTS[head];[body][head]xfade=duration=${fade}:offset=${seconds - fade},format=yuv420p[v]`, '-map', '[v]', '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-movflags', '+faststart', film);
  run('-i', film, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', picture);
  // Only a recording without an error replaces the one before.
  await copyFile(film, join(ROOT, 'content/vibes', name, 'cover.mp4'));
  await copyFile(picture, join(ROOT, 'content/vibes', name, 'cover.webp'));
  console.log(name);
}


const folder = await mkdtemp(join(tmpdir(), 'covers-'));
const browser = await chromium.launch();

try {
  for (const name of process.argv.slice(2)) {
    await record(browser, name, folder);
  }
} finally {
  await browser.close();
  await rm(folder, { recursive: true });
}
