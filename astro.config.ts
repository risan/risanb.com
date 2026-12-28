// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import expressiveCode from 'astro-expressive-code';
import { unified } from '@astrojs/markdown-remark';
import { countCopies } from './src/lib/count-copies.mjs';
import { rehypeFigure } from './src/lib/rehype-figure.mjs';
import { remarkHugoShortcodes } from './src/lib/remark-hugo-shortcodes.mjs';
import { monographLight, monographDark } from './src/lib/shiki-monograph.mjs';

// publicDir is `static/` rather than Astro's default `public/`: the Hugo-era
// layout kept it that way, so `static/img/x.png` resolves to `/img/x.png`.
export default defineConfig({
  site: 'https://risanb.com',

  // Every page is `<route>/index.html` and canonical with a trailing slash. The
  // redirect map and Cloudflare's `auto-trailing-slash` depend on it, so it is
  // stated rather than left to the defaults.
  build: { format: 'directory' },
  trailingSlash: 'always',

  publicDir: './static',
  outDir: './dist',

  integrations: [
    vue(),
    sitemap({
      // The pages are already built here, so each one says itself if it belongs in the sitemap, and its date.
      serialize(item) {
        const html = readFileSync(`./dist${new URL(item.url).pathname}index.html`, 'utf8');

        if (html.includes('<meta name="robots" content="noindex">')) {
          return undefined;
        }

        const lastmod = html.match(/<meta property="article:modified_time" content="([^"]+)">/)?.[1];

        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    expressiveCode({
      themes: [monographLight, monographDark],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.name === 'monograph-dark' ? '.dark' : false),
      defaultProps: {
        frame: 'terminal',
      },
      shiki: {
        langAlias: {
          'go-html-template': 'html',
        },
      },
      frames: {
        showCopyToClipboardButton: true,
        removeCommentsWhenCopyingTerminalFrames: false,
      },
      plugins: [countCopies()],
    }),
  ],

  vite: {
    // Only used for its preflight reset; the site's own CSS is in styles/global.css.
    plugins: [tailwindcss()],
  },

  markdown: {
    // Configured on the unified processor explicitly (Astro 7+ default processor is Sätteri).
    processor: unified({
      remarkPlugins: [remarkHugoShortcodes],
      rehypePlugins: [rehypeFigure],
    }),
  },

  // These belong to the top-level `image` key; under `markdown.image` they are
  // silently ignored. 'constrained' fits images to the column without exceeding
  // their natural size, and emits a srcset so phones don't download 1950px originals.
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
});
