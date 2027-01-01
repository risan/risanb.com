---
title: Kilat
searchTitle: 'Kilat: Fast Text and Code Editor for Windows'
tagline: A small code editor for Windows that also opens a CSV of 1 GB in a blink.
caption: A text and code editor in one file of under 6 MB. It shows the first rows of a 1 GB table in 0.06 seconds, and it finds your functions without a language server. I just didn't want to wait for my editor.
intro: Kilat is Indonesian for a flash of lightning. It's a text and code editor for Windows that also opens CSV, Excel and Word files. I wanted it to start faster and use less memory than Zed and Sublime Text, and to do that in one small file.
featured: 5
date: 2026-12-30
group: Tools
url: https://kilat.risanb.com/
repo: https://github.com/risan/kilat
cover: ./cover.webp
coverAlt: The homepage, with a drawing of the editor and a firefly
features:
  - name: Open a gigabyte table
    text: The first rows of a 1 GB CSV show at once, and you can edit cells.
    shot: ./table.webp
    alt: The last of 14,820,000 made-up rows, with one cell being edited. A drawing from the website of Kilat
  - name: Go to the definition
    text: Ctrl+click or F12, also into your dependencies.
    shot: ./definition.webp
    alt: A TypeScript file with an underlined function name, ready to click. A drawing from the website of Kilat
  - name: See your changes
    text: Changed lines in the margin, and the file before and after, side by side.
    shot: ./changes.webp
    alt: The old and the new version of a file side by side. A drawing from the website of Kilat
  - name: Excel and Word
    text: Sheets with charts and documents open without Office, to read.
  - name: At home in WSL
    text: Open a Linux folder, and Kilat uses the git inside it.
stack:
  - name: Rust
    use: The whole editor, one .exe. It draws its own window, without a browser and without the graphics card.
call: Free and open source, one file for Windows. It isn't code signed, so Windows shows a warning the first time.
---
## A gigabyte, and a few bookmarks

The easy way to open a file is to read all of it and then show it. With a CSV of 1 GB, that means waiting, and a lot of memory. Kilat reads the first 1 MB, shows you the first rows, and counts the rest in the background.

It doesn't keep the rows. It keeps bookmarks: where in the file every 64th row starts. When there are too many, it keeps every second one, and so on.

<div class="demo" id="demo-marks">
  <p class="demo-title">Find a row without keeping the rows</p>
  <div class="demo-controls">
    <label><span>Rows in the file: <b data-rows></b></span><input type="range" data-size min="0" max="6" value="4"></label>
    <label><span>Show me row <b data-row></b></span><input type="range" data-place min="0" max="1000" value="472"></label>
  </div>
  <div class="demo-stats" aria-live="polite">
    <div><span>A bookmark every</span><strong data-gap></strong></div>
    <div><span>Read from the disk</span><strong data-read></strong><span data-range></span></div>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">The rule of Kilat, with made-up rows of 70 bytes. A bookmark takes 16 bytes, and "every row" counts 8 bytes for each.</p>
</div>

There is a catch. A cell in quotes can have a line break in it, so a new line is not always a new row. One stray quote could turn the rest of your gigabyte into a single cell. So a quote that isn't closed within 1 MB counts as a normal character, and the table becomes read-only, because other programs may see other rows.

## Where is it defined?

Many editors ask a language server, a second program that can take hundreds of MB. Kilat has no server and no index. It first follows the imports of your file. When they don't say enough, it goes through the folder, but only looks properly at a file that has the letters of the name in it. Try it:

<div class="demo" id="demo-find">
  <p class="demo-title">Ctrl+click in a made-up shop</p>
  <pre>// src/checkout.js, no import says where these come from
const sum = total(new Cart().items);
show(formatPrice(sum));</pre>
  <div class="demo-bar"><button type="button" value="total">total</button><button type="button" value="Cart">Cart</button><button type="button" value="formatPrice">formatPrice</button></div>
  <p aria-live="polite"><b data-result></b></p>
  <ul class="demo-list"></ul>
</div>

Names are harder than they look. On a Windows disk, `store.rs` and `Store.rs` are the same file. So just before the first release, Ctrl+click on the type `Store` could take you to the module `store`. Windows happily said yes to both. Now Kilat compares the names on the disk letter by letter.

## What it can't do

There are no extensions, no debugger and no terminal. Excel and Word files are read-only, and so are text files above 128 MB. It runs only on Windows.
