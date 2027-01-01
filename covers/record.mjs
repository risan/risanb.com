#!/usr/bin/env node
/**
 * Records a cover scene to content/vibes/<name>/cover.mp4 and cover.webp. Needs ffmpeg and Playwright:
 *
 *   npm install --no-save playwright && npx playwright install chromium
 *   node covers/record.mjs fx saham
 *
 * PLAYWRIGHT_FROM=<folder>/ uses the Playwright of another project instead.
 *
 * A name without a scene here is one of the open data sites. Their pictures live in the repository of datatins.com:
 *
 *   DATATINS_FROM=../datatins node covers/record.mjs --crf 20 bencana quran-json
 *
 * With --still, only the picture is made. --out <folder> writes somewhere else. A scene with many small moving parts
 * needs a higher --crf (more compression) to stay under 1.5 MB.
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rename } from 'node:fs/promises';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { extname, join, normalize, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = normalize(join(import.meta.dirname, '..'));
const FPS = 25;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.ts': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const { values, positionals } = parseArgs({ allowPositionals: true, options: { still: { type: 'boolean' }, out: { type: 'string' }, crf: { type: 'string', default: '25' } } });
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)('playwright');

const DATATINS = join(resolve(process.env.DATATINS_FROM ?? join(ROOT, '../datatins')), 'src/covers');
const SERVED = ['/covers/', '/content/vibes/', '/node_modules/@fontsource-variable/'];

const server = createServer(async (request, response) => {
  try {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname));

    if (path.startsWith('/datatins/')) {
      const file = await readFile(join(DATATINS, path.slice('/datatins/'.length)), 'utf8');
      response.setHeader('content-type', TYPES['.js']);
      // These files import JSON the way that Vite reads it.
      response.end(extname(path) === '.json' ? `export default ${file}` : file);

      return;
    }

    if (!SERVED.some((folder) => path.startsWith(folder))) {
      throw new Error(`Not a file of a cover: ${path}`);
    }

    response.setHeader('content-type', TYPES[extname(path)] ?? 'application/octet-stream');
    const file = await readFile(join(ROOT, path));
    response.end(extname(path) === '.ts' ? stripTypeScriptTypes(file.toString()) : file);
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
  const address = existsSync(join(ROOT, 'covers', `${name}.html`)) ? `${name}.html?still` : `datatins.html?still&site=${name.replace('-json', '')}`;
  await page.goto(`http://127.0.0.1:${server.address().port}/covers/${address}`);
  await page.waitForFunction(() => window.scene);
  const folder = values.out ? join(values.out, name) : join(ROOT, 'content/vibes', name);
  await mkdir(folder, { recursive: true });
  const frame = async (time) => {
    await page.evaluate((at) => window.scene.draw(at), time);

    return page.screenshot({ type: 'png' });
  };
  const picture = join(folder, 'new-cover.webp');
  const film = join(folder, 'new-cover.mp4');
  const { status } = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', '-', '-c:v', 'libwebp', '-quality', '88', picture], { input: await frame(0), stdio: ['pipe', 'inherit', 'inherit'] });

  if (status !== 0) {
    throw new Error(`ffmpeg could not write ${picture}`);
  }

  if (!values.still) {
    const seconds = await page.evaluate(() => window.scene.seconds);
    const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', values.crf, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', film], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = once(ffmpeg, 'close');

    for (let index = 0; index < seconds * FPS; index += 1) {
      if (!ffmpeg.stdin.write(await frame(index / FPS))) {
        await Promise.race([once(ffmpeg.stdin, 'drain'), closed]);
      }
    }

    ffmpeg.stdin.end();
    const [code] = await closed;

    if (code !== 0) {
      throw new Error(`ffmpeg could not write ${film}`);
    }

    await rename(film, join(folder, 'cover.mp4'));
  }

  await rename(picture, join(folder, 'cover.webp'));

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
