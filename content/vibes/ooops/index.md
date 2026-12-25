---
title: Ooops!
searchTitle: 'Ooops!: Error Tracker on Your Own Cloudflare'
tagline: An error tracker that you host yourself, on Cloudflare's free plan.
caption: Your visitors don't tell you when the page breaks, they just leave. Ooops! catches the error, puts the repeats together and emails you when something new breaks.
intro: Your visitors don't tell you when the page breaks, they just leave. Ooops! catches the errors in your browser and Node.js apps, puts the repeats together and emails you when something new breaks. It's one Worker and one database in your own account, and it costs nothing.
featured: 3
date: 2026-12-20
group: Tools
url: https://ooops.risanb.com/
repo: https://github.com/risan/ooops
cover: ./cover.webp
coverAlt: The homepage, with made-up errors
features:
  - name: One issue
    text: Not 10,000 errors. Repeats are counted, also after a new build.
    shot: ./issues.webp
    alt: The issue list, with made-up errors from three apps
  - name: What happened before
    text: The clicks and failed requests that led to the error.
    shot: ./issue.webp
    alt: One issue, with the original file names and what happened before the error
  - name: The month at a glance
    text: Errors per day, and the issues that cause most of them.
    shot: ./analytics.webp
    alt: The analytics page, with made-up errors
  - name: Email alerts
    text: For new errors, and for old ones that come back.
  - name: Private text stays out
    text: One option removes numbers, emails and quoted text.
  - name: Your agent can read it
    text: Claude Code, Codex or Cursor can look into an issue through MCP.
before:
  when: '2020'
  text: I wrote here how to send the errors of a Laravel app to Raygun. It's a good service. I just always wanted one that is small enough to own.
  url: /posts/integrating-raygun-with-laravel/
  link: The old post
stack:
  - name: TypeScript
    use: The server part, and a client that you copy into your app.
  - name: Vue
    use: The dashboard.
  - name: SQLite
    use: The database, with one row for each issue. Cloudflare runs it and calls it D1.
call: Free, open source, and it runs in your own Cloudflare account.
---
## A map without the treasure

The code on a live site is squeezed into one long line, so an error happens at something like `app.js:1:28`. A source map translates this back to your own file. But a source map normally holds a copy of your whole source code, and that's not something you want to send around.

It turns out that the translation doesn't need the code at all. Move through the minified code, or click on it:

<div class="demo" id="demo-map">
  <p class="demo-title">Where did it break?</p>
  <div class="demo-controls"><label><span><b data-before></b> is <b data-after></b></span><input type="range" min="0" max="89" value="0"></label></div>
  <div class="demo-box"><p class="demo-sub">The minified code, which everyone can see</p><pre data-minified style="cursor: pointer"></pre></div>
  <div class="demo-box" style="margin-top: 12px"><p class="demo-sub">What Ooops! stores, besides the file and function names</p><pre data-map></pre></div>
  <div class="demo-bar"><label><input type="checkbox" data-own> Show the original code</label></div>
  <div class="demo-box"><p class="demo-sub">recipe.ts, only on your computer</p><pre data-source></pre></div>
  <p class="demo-note">A real source map from esbuild, decoded by about 20 lines of JavaScript on this page. The dashboard uses a library for it.</p>
</div>

Each group of letters is a few small numbers: how far to move in the minified code, and how many lines and columns in the original. So Ooops! throws the source code away before the upload, and still tells you `recipe.ts:4:25`.

And if there is no map for exactly this build, the line just stays minified. A map from another build looks fine but points to the wrong line, and that's worse because you will believe it.

## 100,000 writes a day

That's what the free plan allows, and one bad loop can use it up in minutes. How Ooops! stays far below it is a story of its own, with two more demos: [Building an Error Tracker on Cloudflare's Free Plan](/posts/building-an-error-tracker-on-cloudflares-free-plan/).

## Who watches the tracker?

An error tracker that is broken looks exactly like an app without errors. So Ooops! also emails you about itself: when 80% of the daily writes are used, when it's full, or when a project loses new errors.

## What it doesn't have

No teams, no performance tracing and no session replay. If you need those, Sentry is great.
