---
title: Ooops!
tagline: An error tracker that you host yourself, on Cloudflare's free plan.
intro: Ooops! catches the errors in your browser and Node.js apps, groups the repeats and emails you when something new breaks. It's one Worker and one database, made for one person with a few web apps. Something like Sentry has more features, but this one is small enough to own.
date: 2026-12-20
group: Tools
url: https://ooops.risanb.com/
repo: https://github.com/risan/ooops
cover: ./cover.webp
coverAlt: The homepage, with made-up errors
features:
  - name: One issue, not 10,000 errors
    text: Repeats are counted inside your app first. The same bug stays the same issue after a new build.
  - name: Readable stack traces
    text: You see the original file and line, but the source code never leaves your build.
  - name: What happened before
    text: The page changes, clicks and failed requests that led to the error.
  - name: Email alerts
    text: For new errors, for resolved ones that come back, and for known ones that suddenly grow.
  - name: Private text stays out
    text: One option removes quoted text, numbers and email addresses before anything is sent.
  - name: Your agent can read it
    text: With the MCP server, Claude Code, Codex or Cursor can look into an issue and link the fix.
stack:
  - name: Cloudflare Workers
    use: One Worker receives the errors, serves the dashboard and sends the alerts.
  - name: D1
    use: The database, with one row for each issue instead of one for each error.
  - name: Vue
    use: The dashboard.
  - name: TypeScript
    use: The Worker, and a client without dependencies that you copy into your app.
  - name: trace-mapping
    use: Finds the original position of a stack frame, in the browser.
---

![The issue list, with made-up errors from three apps](issues.webp)

## The part I already wrote about

Most of the design comes from one limit: the free plan of D1 allows 100,000 written rows per day, and one bad loop can use that up in minutes. How Ooops! stays far below it is a story of its own, with two demos: [Building an Error Tracker on Cloudflare's Free Plan](/posts/building-an-error-tracker-on-cloudflares-free-plan/).

This page is about another part, the stack traces.

## A map without the code

The code on a live site is minified, so an error happens at something like `app.js:1:28`. The build can write a source map that translates this back to your own file. But a source map normally holds a copy of your whole source code, and that's not something you want to send around.

It turns out that the translation doesn't need the code at all. A map has a list of file names, a list of names, and a long string that looks like garbage. This string is the interesting part. Move through the minified code, or click on it:

<div class="demo" id="demo-map">
  <p class="demo-title">Where did it break?</p>
  <div class="demo-controls"><label><span><b data-before></b> is <b data-after></b></span><input type="range" min="0" max="89" value="0"></label></div>
  <div class="demo-box"><p class="demo-sub">The minified code, which everyone can see</p><pre data-minified style="cursor: pointer"></pre></div>
  <div class="demo-box" style="margin-top: 12px"><p class="demo-sub">What Ooops! stores, besides the file and function names</p><pre data-map></pre></div>
  <div class="demo-bar"><label><input type="checkbox" data-own> Show the original code</label></div>
  <div class="demo-box"><p class="demo-sub">recipe.ts, only on your computer</p><pre data-source></pre></div>
  <p class="demo-note">A real source map from esbuild, decoded by about 20 lines of JavaScript on this page. The dashboard uses a library for it.</p>
</div>

Each group of letters is a few small numbers: how many characters to move in the minified code, then how many lines and columns in the original. They only say how far it is from the group before, so they stay short.

So the upload script removes the source code from the map before it sends it, and the Worker removes it again in case somebody sends it anyway. What's left is still private, because it has your file and function names. It stays behind the login, and the dashboard does the translation in your browser.

The price is that Ooops! can't show the lines around the error like other trackers do. You get `recipe.ts:4:25` and open your editor.

![One issue: the original file names, and what happened before the error](issue.webp)

## The right map or none

A map from another build looks fine, but it points to the wrong line. That's worse than no map, because you will believe it. So there is no "use the latest one": a map belongs to one project, one release and one exact file. Uploading a different map for the same file is an error, and a frame without a match just stays minified.

They also need space, so a daily cleanup keeps the maps of up to 20 releases of each project. When the maps are big it keeps fewer, but never less than the newest one.

## Who watches the tracker?

An error tracker that is broken looks exactly like an app without errors. So Ooops! also emails you about itself: when 80% of the daily writes are used, when it's full and stops recording, or when a project loses new errors.

And if the database refuses everything, it can't even remember that it already sent an email. In that case it only writes at three fixed times per day until the database is back.

![The analytics page, with made-up errors](analytics.webp)

## What it doesn't have

There are no teams or roles, no performance tracing and no session replay. It also doesn't keep every single event, only the counts and a few samples of each issue.
