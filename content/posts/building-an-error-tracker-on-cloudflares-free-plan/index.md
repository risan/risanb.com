---
title: Building an Error Tracker on Cloudflare's Free Plan
date: 2026-12-24
description: One bad loop can use up D1's daily write limit in minutes. Here is how Ooops! groups errors in the browser and stays far below it.
categories: [log]
tags: [cloudflare, javascript, sqlite]
images: [/posts/building-an-error-tracker-on-cloudflares-free-plan/og.png]
---
I just open sourced [Ooops!](https://ooops.risanb.com), a small error tracker that you host yourself. It catches errors from browser and Node.js apps, groups the repeats and emails you when something new breaks. It's basically one [Cloudflare Worker](https://developers.cloudflare.com/workers/) and one [D1](https://developers.cloudflare.com/d1/) database, and it fits the free plan.

![The issue list, with example data](issues.webp)

Fitting the free plan turned out to be the interesting part.

## One bad loop

The [D1 free plan](https://developers.cloudflare.com/d1/platform/pricing/) gives you 5 million rows read per day, but only 100,000 rows written. [Since September](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/), going over the limit makes every D1 query on the account fail until midnight UTC. So one app with a bad loop could also take down my other apps.

Try it. This is one bug in one app, and the only question is how you store it:

<link rel="stylesheet" href="/posts/building-an-error-tracker-on-cloudflares-free-plan/demos.css">
<div class="oo not-prose" id="demo-writes">
  <p class="oo-title">Rows written in one day</p>
  <div class="oo-controls">
    <label><span>Errors per second in each tab: <b data-rate>10</b></span><input type="range" min="0" max="5" value="3"></label>
    <label><span>Open tabs: <b data-tabs>1</b></span><input type="range" min="0" max="5" value="0"></label>
  </div>
  <div class="oo-stats">
    <div><span><i class="oo-key" style="background: var(--one)"></i>One row per event</span><strong data-one>Limit reached after 2h 46m</strong><span data-one-note>then every D1 query fails</span></div>
    <div><span><i class="oo-key" style="background: var(--two)"></i>Ooops!</span><strong data-two>About 8,680 rows</strong><span data-two-note>in one day</span></div>
  </div>
  <div class="oo-chart"><div class="oo-tip" hidden><b></b><div><i class="oo-key" style="background: var(--one)"></i><b></b> one row per event</div><div><i class="oo-key" style="background: var(--two)"></i><b></b> Ooops!</div></div></div>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Time</th><th>One row per event</th><th>Ooops!</th></tr></thead><tbody></tbody></table></details>
  <p class="oo-note" style="margin-top: 0.5rem">A simple model: one bug, default settings, email alerts on.</p>
</div>

Drag the first slider and the Ooops! line doesn't move at all. Two things make that work. The first one is that a bug has only one row in the `issues` table, and a repeat just updates it:

```sql
INSERT INTO issues (project_id, fingerprint, level, message, count, first_seen, last_seen)
VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
ON CONFLICT (project_id, fingerprint) DO UPDATE SET
  count = count + excluded.count,
  last_seen = MAX(last_seen, excluded.last_seen);
```

That's the short version. The real query also handles releases, alerts and bots.

## Group in the browser

One row per issue is not enough, because 10 updates per second are still 10 writes per second. So the second thing is that the client does the grouping before it sends anything. It hashes the level, the error type and the top 5 stack frames into a fingerprint, counts the repeats in memory and sends them every 30 seconds. An error that fires 300 times between two sends is one item with `count: 300`. A faster loop only makes that number bigger.

The fingerprint has to survive a deploy, and this is where it gets tricky. Line numbers change with almost every build, so they are left out. But bundlers also put a hash in the file name, and minifiers give the functions new short names. Deploy a few builds, then turn off one of the checkboxes:

<div class="oo not-prose" id="demo-grouping">
  <p class="oo-title">The same bug, build after build</p>
  <div class="oo-bar"><button type="button">Deploy a new build</button><label><input type="checkbox" data-hash checked> Remove the build hash</label><label><input type="checkbox" data-names checked> Ignore the short names</label></div>
  <div class="oo-split">
    <div class="oo-box"><p class="oo-sub">Stack trace in the browser</p><pre></pre></div>
    <div class="oo-box"><p class="oo-sub">What the client hashes</p><pre></pre></div>
  </div>
  <div style="margin-top: 1rem" aria-live="polite"><p class="oo-sub">In the dashboard: <b data-status>1 issue after 1 build</b></p><ul class="oo-issues"></ul></div>
</div>
<script type="module" src="/posts/building-an-error-tracker-on-cloudflares-free-plan/demos.js"></script>

Without these two steps, every deploy would turn an old bug into a new issue, and email you about it again. But ignoring the names has a price. `_ index.js` can be almost any bug, so for minified code the error message becomes part of the fingerprint too, without the short variable names, quoted values and numbers. It's not perfect though. If your own messages contain something like a user name without quotes, the issue still splits.

## The index I did not add

The dashboard sorts issues by `last_seen`, so an index on it looks like the obvious choice. But `last_seen` changes on almost every repeat, and D1 counts each index update as one more row. These are the numbers that D1 reports for a plain repeat, with no new stack trace and no waiting email:

| One repeat | Rows written |
| --- | --- |
| Issue, daily count and usage counter | 3 |
| The same, with an index on `last_seen` | 4 |

That's 33% more writes for a list that only one person looks at. The read limit is 50 times higher, so the dashboard just sorts without an index.

The email alerts do have one, but it's a partial index:

```sql
CREATE INDEX issues_alert ON issues (alert) WHERE alert IS NOT NULL;
```

It only holds the issues that wait for an email. All the other writes don't touch it.

![An alert email, with example data](email.webp)

## Stop before D1 does

Ooops! counts its own writes and stops at around 50,000 rows per day by default, which leaves about half for my other apps. It doesn't stop all at once:

- **At 80%**, it still counts the errors but stops saving stack traces and daily numbers.
- **At 100%**, it answers `429` with a `Retry-After` header. A tab that stays open keeps counting in memory, up to a million per issue, and tries again after midnight UTC.
- **Each project** can send 5,000 items per day. That's why the line in the chart goes flat when you open more tabs.

![The usage page at 83% of the budget: recipe-box has reached its cap, and only counts are stored](usage.webp)

## Old tabs keep old bugs

You deploy a fix and resolve the issue. But someone still has the old page open in a tab, and it hits the same error a minute later. Is the bug back?

<div class="oo not-prose">
  <p class="oo-title">Two errors after the issue was resolved</p>
  <div class="oo-lanes">
    <div class="oo-line"><span>You resolve the issue</span></div>
    <div class="oo-lane" style="--lane: var(--one)"><p>Page opened <b>before</b></p><div class="oo-track" style="--from: 12%; --to: 72%"><i></i></div><p class="oo-sub">Old code. The error is counted, the issue stays resolved.</p></div>
    <div class="oo-lane" style="--lane: var(--two)"><p>Page opened <b>after</b></p><div class="oo-track" style="--from: 62%; --to: 88%"><i></i></div><p class="oo-sub">New code. The bug is back, so the issue opens again.</p></div>
  </div>
  <p class="oo-note" style="margin-top: 0.6rem">○ page opened &nbsp; ● error</p>
</div>

Comparing releases doesn't really help, since a release ID like a commit hash has no order. A timestamp from the browser doesn't help either, because the clock on the device can be wrong. So the client sends how long its page has been open, and the Worker does the rest with its own clock. Simplified:

```javascript
const startedAt = Date.now() - age;
const reopen = issue.status === 'resolved' && startedAt > issue.resolved_at;
```

One number in the request, and no more false alarms from a tab that someone opened last week.

## Readable stack traces without public source maps

A production stack trace is useless without source maps, but publishing them also publishes your code. So your build sends them to Ooops! with the source code stripped out, and leaves the original map files out of the deploy. The uploaded maps stay behind the login. The dashboard then translates the stack trace in your browser:

![One issue, with the original file names and the steps before the error](issue.webp)

## Let the agent read it

There is also an MCP server in the same Worker. Claude Code, Codex or Cursor can read an issue with its stack trace, then link the fix and resolve it. The dashboard has the setup and some prompts to start with:

![The MCP page](mcp.webp)

## What you give up

There is no history of every single event, only counts and 3 samples per issue at most. It's also made for one owner, so there are no teams or roles. If you need those, use something like Sentry instead.

If you want to try it, the setup guide is in the [GitHub repository](https://github.com/risan/ooops). There is also a version of the guide that you can hand to your coding agent.
