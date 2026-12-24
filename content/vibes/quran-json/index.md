---
title: Quran JSON
tagline: The Quran as plain JSON files, with 15 Arabic scripts and 130 translations.
intro: Quran JSON is an open dataset for people who build Quran apps. You fetch a file and you get the text, a translation or a transliteration. There is no API key and no server code, only files. I started it in 2018 as an npm package, and rebuilt all of it in 2026.
date: 2018-03-25
group: Open data
url: https://quran-json.risanb.com/
repo: https://github.com/risan/quran-json
cover: ./reader.webp
coverAlt: The reader, with chapter 1 and an English translation
features:
  - name: 15 Arabic scripts
    text: Uthmani, Indo-Pak, the Indonesian standard mushaf, and other readings like Warsh and Qalun.
  - name: 130 translations
    text: In 81 languages. Each one has its translator, version and licence in the catalogue.
  - name: One chapter at a time
    text: Every script and translation has one file per chapter, and one file with everything.
  - name: Links to recitations
    text: 597 recordings as URL templates. The audio stays with the sites that host it.
  - name: A reader
    text: A web app on the same files, to read, search and listen.
  - name: Checked every week
    text: A job compares the saved sources with the originals, and fails when one of them has changed.
stack:
  - name: Python
    use: Downloads the sources, checks them and writes all the JSON files.
  - name: pytest
    use: Tests the data itself, like the number of verses and the licences.
  - name: Astro
    use: The documentation page.
  - name: React and shadcn/ui
    use: The reader.
  - name: Cloudflare Workers
    use: Serves the files as static assets, without running any code.
---
## A verse number is not enough

Joining a translation to the Arabic text sounds like the easy part. Chapter 2, verse 255 is always the same verse, right?

It depends on the reading. The Quran is recited in several transmitted readings. Most of the world uses Hafs, but in Morocco and Algeria it is Warsh, and in Libya it is Qalun. They count the verses differently. Hafs has 6,236 verses and Warsh has 6,214, so the numbers move.

You can already see it in Al-Fatihah, the first chapter. These buttons load the real files:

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

All four have 7 verses, but they are not the same 7. Hafs counts the opening line as verse 1. The other three don't, and they split the last verse in two. So if you join by position, almost every translation lands on the wrong verse.

That's why each verse in these readings has a `number_in_hafs` field. The translations follow Hafs, and this field tells you which one belongs to the verse. The reader uses the same field.

For audio that is not enough, because a recording is one reading too. So the reader only plays a recording of the reading that you see, and verse by verse only when the text uses the Hafs numbers.

## 148 editions, 20,000 files

There is no database behind this. Every answer is a file that already exists, and Cloudflare serves static files for free. But the free plan allows 20,000 files per site, and that decides what the API looks like.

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

One file per verse looks nice in a URL. An older version did have verse files, and they were 39% of everything I uploaded. But they only had some of the translations, because all of them would never fit. So now there are no verse files. A chapter file answers the same question, and even the longest chapter is only 23 KB after compression.

There is room for about 25 more editions. After that I have to change the layout or pay.

## The build asks for permission

A translation is somebody's work. Free to read doesn't mean free to copy, and many datasets on the internet skip that part. Mine did too: the old npm package has translations that I had no permission to share. It is deprecated now.

In the new pipeline every edition has a licence status, and the build stops when an edition without a verified permission tries to get in. It's a small function, but nobody can forget it when a new language is added. Three more translations have the right licence, but their source files have empty verses. They are listed as withheld, with the reason, instead of being published half finished.

![The documentation: which script to use, and how each one counts its verses](scripts.webp)

## Never edit the text

The Arabic text comes from publishers like [Tanzil](https://tanzil.net) and [Qur'anpedia](https://quranpedia.net), and most of the time it is copied as it is. When a source has a clear mistake, like a missing space, the fix goes into a public [list of corrections](https://quran-json.risanb.com/meta/qa.json) with the evidence. The letters are never touched.

The transliterations are different. I couldn't find one that I was allowed to share, so the pipeline makes its own from the Arabic text, with the rules of connected reading. The Indonesian one is the same as the ministry's own version in 87% of the verses, and most of the other differences are only spelling.

## What it doesn't do

The transliterations are made by a program, and no qualified reader has checked them yet. There is also no search API, because there is no server. And I don't host the audio, so a recording is gone when its site is gone.
