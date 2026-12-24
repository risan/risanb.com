---
title: DBFinch
tagline: A small SQL client for Windows that is careful with production.
intro: Everybody has a story about the wrong window. You think it's the test database, and it isn't. DBFinch opens SQL Server, PostgreSQL and MySQL from one file of about 15 MB, and it is built around that story. On production it starts in a mode that can look, but not touch.
featured: 1
date: 2026-12-20
group: Tools
url: https://dbfinch.risanb.com/
repo: https://github.com/risan/dbfinch
cover: ./cover.webp
coverAlt: The homepage, with a drawing of the app and a made-up shop database
features:
  - name: Ask
    text: Tabs, completion that knows your tables, and Esc to stop a slow query.
    shot: ./query.webp
    alt: A query and its result, on a made-up shop database
  - name: Edit
    text: Like a spreadsheet, but you see the exact SQL before it runs.
    shot: ./edit.webp
    alt: The SQL of two changed cells, shown before it runs. From the website of DBFinch
  - name: Stay safe
    text: Production has a red bar and starts without the right to write.
    shot: ./production.webp
    alt: A blocked DELETE on production. From the website of DBFinch
  - name: Paste a URL
    text: It fills in the connection form for you.
  - name: Copy it anywhere
    text: As TSV, CSV, JSON or INSERT statements.
  - name: Signed updates
    text: A new version must be signed with my key.
before:
  when: High school
  text: Three of us built a CMS for our school website, and I explained to a jury how it stops SQL injection. The question from back then is the same one here. What can somebody type into this box?
stack:
  - name: Rust
    use: The whole app, one .exe.
  - name: egui
    use: Draws the window with the graphics card. There is no browser inside.
  - name: sqlparser
    use: Reads the SQL before the server does.
  - name: Windows Credential Manager
    use: Keeps the passwords.
call: Free and open source, one file for Windows. It isn't code signed yet, so Windows shows a warning the first time.
---
## Would this run on production?

The simple way to protect a database is to look at the first word. `SELECT` is fine, `DELETE` is not. Try it:

<div class="demo" id="demo-guard">
  <p class="demo-title">Would this run on production?</p>
  <div class="demo-bar" data-examples></div>
  <div class="demo-box"><p class="demo-sub" data-engine></p><pre data-sql></pre></div>
  <div class="demo-stats" aria-live="polite">
    <div><span>Only the first word</span><strong data-simple></strong></div>
    <div><span>DBFinch</span><strong data-guard></strong><span data-reason></span></div>
  </div>
  <p class="demo-note">Each example is one of the tests of DBFinch, so these are its real answers. Nothing runs here.</p>
</div>

The first example is my favourite. SQL Server doesn't need a semicolon between two statements. So a parser reads `SELECT 1 SHUTDOWN` as a column with the name "SHUTDOWN", and the server reads it as "select 1, then turn yourself off".

DBFinch only accepts statements that are known to read, then goes through the words again to find what hides inside. If it can't understand the text, it doesn't run it. Sometimes it refuses a query that was fine, and I think that's the right side to be wrong on.

It's a seat belt, not a guarantee. For that, use a database account that can only read.

## One change, one row

The table on your screen can be old, and somebody else may have deleted the row in the meantime. So after each edit DBFinch checks how many rows were changed. If the answer is not exactly 1, it rolls back everything and tells you to load the table again.

## 50,000 rows, a few on the screen

Big results are fast because of a small lie. All the rows are in memory, but the window only draws the ones that you can see:

<div class="demo" id="demo-grid">
  <p class="demo-title">A result with 50,000 rows</p>
  <div class="demo-stats">
    <div><span>Drawn right now</span><strong data-drawn></strong></div>
    <div><span>Rows on the screen</span><strong data-range></strong></div>
  </div>
  <div data-view tabindex="0" role="region" aria-label="50,000 made-up rows"><div data-content></div></div>
  <div class="demo-bar" style="margin-bottom: 0"><button type="button" data-top>First row</button><button type="button" data-end>Last row</button></div>
  <p class="demo-note">The same idea in HTML, with made-up rows. Scroll, or use the arrow keys.</p>
</div>

It also stops reading at 1,000 rows, or up to 50,000 if you ask for it. A query without a limit is an easy way to fill the memory of your PC.

## What it doesn't have

No charts, no diagrams, no import, and only Windows. There are bigger clients that do all of that well.

<style>
  #demo-grid [data-view] { height: 220px; overflow-y: auto; border: 1px solid var(--rule); border-radius: 5px; background: var(--sunk); }
  #demo-grid [data-content] { position: relative; }
  #demo-grid [data-content] div { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 3rem minmax(0, 1fr) auto; gap: 12px; height: 26px; padding: 0 12px; font: 12px/26px var(--font-mono); border-bottom: 1px solid var(--rule); }
  #demo-grid [data-content] span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  #demo-grid [data-content] span:first-child { color: var(--ink-muted); }
</style>
