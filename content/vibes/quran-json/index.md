---
title: Quran JSON
tagline: The Quran as plain JSON files, with 15 Arabic scripts and 130 translations.
intro: Quran JSON is an open dataset for people who build Quran apps. You fetch a file and you get the text, a translation or a transliteration. There is no API key and no server, only files. I started it in 2018 as an npm package, and rebuilt all of it in 2026.
featured: 5
date: 2018-03-25
group: Open data
url: https://quran-json.risanb.com/
repo: https://github.com/risan/quran-json
cover: ./cover.webp
coverAlt: The opening line of the Quran inside a JSON file
features:
  - name: A reader
    text: Read, search and listen, on the same files that you can use.
    shot: ./reader.webp
    alt: The reader, with chapter 1 and an English translation
  - name: 15 Arabic scripts
    text: Uthmani, Indo-Pak, the Indonesian standard, Warsh, Qalun and more.
    shot: ./scripts.webp
    alt: The documentation, which script to use and how each one counts its verses
  - name: 130 translations
    text: In 81 languages, each with its translator and licence.
  - name: Links to recitations
    text: 597 recordings, on the sites that host them.
  - name: Checked every week
    text: A job compares my copies with the originals.
before:
  when: '2018'
  text: The first version was a small npm package. It was still downloaded 257,458 times in the last 12 months, so a mistake in here ends up in a lot of apps. That makes you careful.
  url: https://www.npmjs.com/package/quran-json
  link: The old package
stack:
  - name: Python
    use: Downloads the sources, checks them and writes the JSON files.
  - name: pytest
    use: Tests the data itself, like the number of verses.
  - name: React and Astro
    use: The reader and the documentation.
  - name: Cloudflare Workers
    use: Serves the files, without running any code.
call: Free, without a key. Each edition says how you may use it.
---
## Verse 7 is not always verse 7

Joining a translation to the Arabic text sounds like the easy part. The same number is the same verse, right?

It depends on the reading. Most of the world recites Hafs, but in Morocco and Algeria it is Warsh, and in Libya it is Qalun. They split the verses in different places. You can already see it in the first chapter:

<style>
  @font-face {
    font-family: 'Amiri Quran JSON';
    src: url('https://quran-json.risanb.com/fonts/amiri-regular.woff2') format('woff2');
    font-display: swap;
  }
  #demo-readings .arabic {
    flex: 1 1 260px;
    font: 24px/2 'Amiri Quran JSON', 'Amiri', 'Noto Naskh Arabic', serif;
    text-align: right;
  }
  #demo-readings .demo-list li {
    align-items: center;
  }
</style>
<div class="demo" id="demo-readings">
  <p class="demo-title">Chapter 1 in four readings</p>
  <div class="demo-bar">
    <button type="button" value="uthmani" data-about="Hafs: 6,236 verses in the whole Quran.">Hafs</button>
    <button type="button" value="warsh" data-about="Warsh: 6,214 verses in the whole Quran.">Warsh</button>
    <button type="button" value="qalun" data-about="Qalun: 6,214 verses in the whole Quran.">Qalun</button>
    <button type="button" value="duri" data-about="al-Duri: 6,218 verses in the whole Quran.">al-Duri</button>
  </div>
  <p class="demo-sub" data-path>GET /text/uthmani/chapters/1.json</p>
  <p aria-live="polite" data-status></p>
  <ul class="demo-list"></ul>
  <p class="demo-note" data-source></p>
</div>

All four have 7 verses, but they are not the same 7. Join by number, and almost every translation lands on the wrong verse. That's why each verse in these readings also says which one it is in Hafs.

## The build asks for permission

A translation is somebody's work. Free to read doesn't mean free to copy, and many datasets skip that part. Mine did too: the old npm package has translations that I had no permission to share, so it is deprecated now.

In the new version the build stops when an edition without a verified permission tries to get in. It's a small function, but nobody can forget it.

## Never edit the text

The Arabic text comes from publishers like [Tanzil](https://tanzil.net) and [Qur'anpedia](https://quranpedia.net). When a source has a clear mistake, like a missing space, the fix goes into a public [list of corrections](https://quran-json.risanb.com/meta/qa.json) with the evidence. The letters are never touched.

## 20,000 files

Static files are free on Cloudflare, but only 20,000 of them. That decides what the API looks like:

<div class="demo" id="demo-files">
  <p class="demo-title">How should the files be split?</p>
  <div class="demo-controls">
    <label><span>Scripts, translations and transliterations: <b data-editions>148</b></span><input type="range" min="1" max="200" value="148"></label>
  </div>
  <table>
    <thead><tr><th>Layout</th><th>Files</th><th>Fits the free plan</th><th>To show chapter 1</th></tr></thead>
    <tbody></tbody>
  </table>
  <p class="demo-note">148 is the number today. One file per verse is counted with the 6,236 verses of Hafs, and some readings have a few less. The sizes are from the Uthmani script, before compression. The site itself needs a few more files.</p>
</div>

One file per verse looks nice in a URL, and it would never fit. A chapter file answers the same question, and even the longest one is only 23 KB after compression.

## What it doesn't do

The transliterations are made by a program, and no qualified reader has checked them yet. There is also no search API, and a recording is gone when its site is gone.
