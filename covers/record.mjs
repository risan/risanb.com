#!/usr/bin/env node
/**
 * Records a cover scene to content/vibes/<name>/cover.mp4 and cover.webp. Needs ffmpeg and Playwright:
 *
 *   npx -y -p playwright playwright install chromium
 *   npx -y -p playwright node covers/record.mjs fx saham
 *
 * With --still, only the picture is made. --out <folder> writes somewhere else. A scene with many small moving parts
 * needs a higher --crf (more compression) to stay under 1.5 MB.
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = normalize(join(import.meta.dirname, '..'));
const FPS = 25;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const { values, positionals } = parseArgs({ allowPositionals: true, options: { still: { type: 'boolean' }, out: { type: 'string' }, crf: { type: 'string', default: '25' } } });
// `npx -p playwright` puts it on the PATH and not next to this file.
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)('playwright');

const server = createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname));

  try {
    response.setHeader('content-type', TYPES[extname(path)] ?? 'application/octet-stream');
    response.end(await readFile(join(ROOT, path)));
  } catch {
    response.writeHead(404).end();
  }
}).listen(0, '127.0.0.1');

await once(server, 'listening');
const browser = await chromium.launch();

async function record(name) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  page.on('pageerror', (error) => {
    throw error;
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/covers/${name}.html?still`);
  await page.waitForFunction(() => window.scene);
  const folder = values.out ? join(values.out, name) : join(ROOT, 'content/vibes', name);
  await mkdir(folder, { recursive: true });
  const frame = async (time) => {
    await page.evaluate((at) => window.scene.draw(at), time);

    return page.screenshot({ type: 'png' });
  };
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', '-', '-c:v', 'libwebp', '-quality', '88', join(folder, 'cover.webp')], { input: await frame(0), stdio: ['pipe', 'inherit', 'inherit'] });

  if (!values.still) {
    const seconds = await page.evaluate(() => window.scene.seconds);
    const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', values.crf, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(folder, 'cover.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });

    for (let index = 0; index < seconds * FPS; index += 1) {
      if (!ffmpeg.stdin.write(await frame(index / FPS))) {
        await once(ffmpeg.stdin, 'drain');
      }
    }

    ffmpeg.stdin.end();
    await once(ffmpeg, 'close');
  }

  await page.close();
  console.log(folder);
}

try {
  for (const name of positionals) {
    await record(name);
  }
} finally {
  await browser.close();
  server.close();
}
