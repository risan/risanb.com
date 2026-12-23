---
title: Building an Error Tracker on Cloudflare's Free Plan
date: 2026-12-24
description: How Ooops! groups errors in the browser and keeps one row per issue, so it stays under D1's daily write limit.
categories: [log]
tags: [cloudflare, javascript, sqlite]
images: [/posts/building-an-error-tracker-on-cloudflares-free-plan/og.png]
---
I just open sourced [Ooops!](https://ooops.risanb.com), a small error tracker that you host yourself. It catches errors from browser and Node.js apps, groups the repeats and emails you when something new breaks. It's basically one [Cloudflare Worker](https://developers.cloudflare.com/workers/) and one [D1](https://developers.cloudflare.com/d1/) database, and it fits the free plan.

![The issue list, with example data](issues.webp)

## Writes are the real limit

The [D1 free plan](https://developers.cloudflare.com/d1/platform/pricing/) gives you 5 million rows read per day, but only 100,000 rows written. And [since September](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/), going over the limit makes every D1 query on the account fail until midnight UTC. So one app with a bad loop could also take down my other apps.

One row per event was never going to work. Ooops! keeps one row per issue instead, and a repeat only updates that row:

```sql
INSERT INTO issues (project_id, fingerprint, level, message, count, first_seen, last_seen)
VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
ON CONFLICT (project_id, fingerprint) DO UPDATE SET
  count = count + excluded.count,
  last_seen = MAX(last_seen, excluded.last_seen);
```

That's the short version. The real query also handles releases, alerts and bots. A repeat usually writes 2 rows, the issue and its daily count, plus one usage row per request.

Each issue keeps 3 samples at most, with the stack trace and the steps before the error. The 3 slots are reused in turn.

## Group in the browser

The client does the grouping before it sends anything. It hashes the level, the error type and the top 5 stack frames into a fingerprint, then counts the repeats in memory and sends them every 30 seconds. An error that fires 10,000 times in one tab is still one item per request.

Line numbers are left out, because they change with almost every deploy. The file names were trickier. Bundlers put a hash in them, so `index-BxQ3k9aZ.js` becomes a different file after the next build, and the same error would show up as a new issue. So the client removes the hash first:

```javascript
const file = cleanFileName('https://example.com/assets/index-BxQ3k9aZ.js:1:4821');

console.log(file); // index.js
```

Hashes with a digit or mixed case are easy to spot. A file like `vendor.cafebabe.js` keeps its name, because `cafebabe` could also be a real word.

## The index I did not add

The dashboard sorts issues by `last_seen`, so an index on it looks like the obvious choice. But `last_seen` changes on almost every repeat, and D1 counts each index update as one more row written. Reads are cheap here and writes are not, so the dashboard just sorts without an index.

The email alerts do have one, but it's a partial index:

```sql
CREATE INDEX issues_alert ON issues (alert) WHERE alert IS NOT NULL;
```

It only holds the issues that wait for an email. All the other writes don't touch it.

## Stop before D1 does

Ooops! counts its own writes and stops at around 50,000 rows per day by default, which leaves about half for my other apps:

- At 80% of the budget, it still counts the errors but stops saving samples and daily numbers.
- At 100%, it answers `429` with a `Retry-After` header. A tab that stays open keeps counting in memory and tries again after midnight UTC.

Each project also has its own daily cap, so one noisy app doesn't use up everything that easily.

## Resolved issues and old tabs

You deploy a fix and resolve the issue, but someone still has the old page open in a tab. That tab runs the old code, so it hits the same error and the issue opens again.

Comparing release numbers doesn't really help, since a release ID like a commit hash has no order. So the client sends how long its page has been open, and the Worker works out when that page was loaded. Simplified:

```javascript
const startedAt = Date.now() - age;
const reopen = issue.status === 'resolved' && startedAt > issue.resolved_at;
```

If the page was loaded before you resolved the issue, the error is counted but the issue stays resolved. It sends a duration instead of a timestamp, so a wrong clock on the user's device doesn't matter.

## A few other things

- **Private source maps.** Your build uploads the maps without the source code in them, and they stay behind the login. You get real file names and line numbers without publishing the maps.
- **MCP for coding agents.** Claude Code, Codex or Cursor can read an issue with its stack trace, then link the fix and resolve it.
- **No password to store.** The dashboard sits behind [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/), which emails you a one-time code. The Worker still verifies the Access token by itself.

![One issue, with the original file names from the source maps](issue.webp)

## What you give up

There is no history of every single event, only counts and a few samples. It's also made for one owner, so there are no teams or roles. If you need those, use something like Sentry instead.

If you want to try it, the setup guide is in the [GitHub repository](https://github.com/risan/ooops). There is also a version of the guide that you can hand to your coding agent.
