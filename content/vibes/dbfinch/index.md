---
title: DBFinch
tagline: A small SQL client for Windows that is careful with production.
intro: DBFinch opens SQL Server, PostgreSQL and MySQL databases from one file of about 15 MB, without an installer. You can browse tables, run queries and edit rows. Most database clients do that too, so the interesting part is everything that it refuses to do.
date: 2026-12-20
group: Tools
url: https://dbfinch.risanb.com/
repo: https://github.com/risan/dbfinch
cover: ./query.webp
coverAlt: A query and its result, on a made-up shop database
features:
  - name: Three databases, one window
    text: SQL Server, PostgreSQL and MySQL. Paste a connection URL and it fills in the form.
  - name: Queries in tabs
    text: Completion that knows your tables, a history you can search, and Esc to stop a slow query.
  - name: Edit rows like a spreadsheet
    text: You see the exact SQL before it runs, and all changes go in one transaction.
  - name: Production is read-only
    text: A connection tagged Prod gets a red bar and starts without the right to write.
  - name: Copy it anywhere
    text: Results as TSV, CSV, JSON or INSERT statements.
  - name: Signed updates
    text: It checks for a new version once a day and only installs one that is signed with my key.
stack:
  - name: Rust
    use: The whole app, one .exe without a runtime to install next to it.
  - name: egui
    use: Draws the window with the graphics card. There is no browser inside.
  - name: Tokio
    use: Runs the database work away from the window, so a slow query never freezes it.
  - name: tiberius, tokio-postgres, mysql_async
    use: The drivers for the three databases.
  - name: sqlparser
    use: Reads the SQL before the server does, for the read-only check.
  - name: Windows Credential Manager
    use: Keeps the passwords.
---
## What does read-only mean?

Everybody has a story about the wrong window. You think it's the test database, and it isn't. So a production connection should refuse everything that writes.

The simple way is to look at the first word: `SELECT` is fine, `DELETE` is not. Try it:

<div class="demo" id="demo-guard">
  <p class="demo-title">Would this run on production?</p>
  <div class="demo-controls">
    <label style="flex: 3 1 260px"><span>SQL</span><input type="text" value="SELECT 1 SHUTDOWN" autocapitalize="off" autocomplete="off" spellcheck="false"></label>
    <label style="flex: 1 1 130px"><span>Database</span><select><option>SQL Server</option><option>PostgreSQL</option><option>MySQL</option></select></label>
  </div>
  <div class="demo-bar">
    <button type="button" data-engine="SQL Server" data-sql="SELECT 1 SHUTDOWN">No semicolon</button>
    <button type="button" data-engine="PostgreSQL" data-sql="WITH d AS (DELETE FROM orders RETURNING *) SELECT * FROM d">Delete in a WITH</button>
    <button type="button" data-engine="MySQL" data-sql="SELECT 1 /*!50000 INTO OUTFILE '/tmp/x' */">A comment that runs</button>
    <button type="button" data-engine="PostgreSQL" data-sql="SELECT setval('orders_id_seq', 1)">A function</button>
    <button type="button" data-engine="SQL Server" data-sql="SELECT note FROM log WHERE note = 'DELETE FROM orders'">Only text</button>
  </div>
  <div class="demo-stats" aria-live="polite">
    <div><span>Only the first word</span><strong data-simple></strong></div>
    <div><span>DBFinch</span><strong data-guard></strong><span data-reason></span></div>
  </div>
  <p class="demo-note">The demo has the word lists of DBFinch, but only a small part of its parser. It never runs anything.</p>
</div>

The first example is my favourite. SQL Server doesn't need a semicolon between two statements. So a parser reads `SELECT 1 SHUTDOWN` as a column with the name "SHUTDOWN", and the server reads it as "select 1, then turn yourself off".

DBFinch parses the SQL and only accepts statements that are known to read. Then it goes through the words again to find the things that hide inside a query. If it can't understand the text, it doesn't run it. This means that a valid but unusual query is sometimes refused, and I think that's the right side to be wrong on.

On PostgreSQL and MySQL the query also runs inside a read-only transaction, so the server checks too. SQL Server doesn't have those. That's why the guard is still not a guarantee: for that, use a database account that can only read.

![A blocked DELETE on production. This picture is the drawing of the app from its website](production.webp)

## One change, one row

When you edit a cell, DBFinch writes an `UPDATE` with the primary key of that row. But the table on your screen can be old, and somebody else may have deleted the row in the meantime.

So after each statement it checks how many rows were changed. If the answer is not exactly 1, it rolls back everything and tells you to load the table again. A table without a primary key can't be edited at all, because there is no safe way to say which row you mean.

![The SQL before it runs, also from the website](edit.webp)

## 50,000 rows in a small window

A query without a limit on a big table is an easy way to fill the memory of your PC. DBFinch stops reading after 1,000 rows, or up to 50,000 if you change the setting, and always at 40 MB. Then it tells the server to stop as well.

All those rows are in memory, but the window only draws the ones that you can see:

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
<style>
  #demo-grid [data-view] { height: 220px; overflow-y: auto; border: 1px solid var(--rule); border-radius: 5px; background: var(--sunk); }
  #demo-grid [data-content] { position: relative; }
  #demo-grid [data-content] div { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 5rem 1fr auto; gap: 12px; height: 26px; padding: 0 12px; font: 12px/26px var(--font-mono); border-bottom: 1px solid var(--rule); }
  #demo-grid [data-content] span:first-child { color: var(--ink-muted); }
</style>

The rows themselves are not stored cell by cell. Each column is one long piece of text, with a list of where each value ends. That's 4 bytes per cell on top of the text, instead of 24 bytes for a normal Rust string.

## What to know before you try it

It's only for Windows, and the file isn't code signed yet, so Windows shows a warning the first time. It's also young, and it has no charts, no diagrams and no import. If you need those, there are bigger clients that do it well.
