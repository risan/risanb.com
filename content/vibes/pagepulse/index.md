---
title: Pagepulse
tagline: Web analytics without cookies, on a database that you own.
intro: Pagepulse shows how many people visit a website, what they read and where they come from. It runs in your own Cloudflare account and the free plan is enough for most personal sites. This site uses it too, so unless you block it, it has just counted your visit to this page.
date: 2026-09-22
group: Tools
url: https://pagepulse.risanb.com/
repo: https://github.com/risan/pagepulse
cover: ./cover.webp
coverAlt: The homepage, with made-up traffic for an example blog
features:
  - name: One script for each site
    text: A small script tag, about 2 KB to download. One install and one dashboard for all your sites.
  - name: How people read
    text: Time on page, scroll depth, which posts people finish and which one they open next.
  - name: Insights in plain sentences
    text: It says what changed, such as a new source that suddenly sends visitors.
  - name: Views and likes on your pages
    text: A view counter and a like button for your readers, without accounts.
  - name: It writes to you
    text: A report every Monday, and an email when a site has much more traffic than usual.
  - name: Nothing to buy
    text: No server and no subscription. The data stays in your own database for as long as you want.
stack:
  - name: Cloudflare Workers
    use: One Worker receives the events and serves the dashboard, behind Cloudflare Access.
  - name: D1
    use: The SQLite database of Cloudflare, with one row for each page view.
  - name: TypeScript
    use: The Worker. The tracking script is plain JavaScript without dependencies.
  - name: Vue
    use: The dashboard, built into the Worker.
  - name: d3-geo
    use: The globe with the countries of your visitors.
---

![The dashboard, with made-up traffic for an example blog](dashboard.webp)

## Counting people without knowing them

To count visitors you have to recognize a second visit, and that's what the cookie is normally for. Without a cookie, there are only two things to work with: the IP address and the name of the browser. Pagepulse doesn't want to keep those.

So it mixes them with a random value, makes a short code from the result, and only stores the code. The same person gets the same code all day. At midnight UTC there is a new random value, and the first visit of the new day deletes the old one. Let Ana and Budi open a few pages, then go to the next day:

<div class="demo" id="demo-visitors">
  <p class="demo-title">It's <span data-day>Monday</span></p>
  <div class="demo-bar"><button type="button" data-visitor="Ana">Ana opens a page</button><button type="button" data-visitor="Budi">Budi opens a page</button><button type="button" data-next>Next day</button></div>
  <div class="demo-stats" aria-live="polite">
    <div><span>Page views</span><strong data-views>2</strong></div>
    <div><span>Visitors</span><strong data-visitors>1</strong></div>
  </div>
  <div class="demo-box"><p class="demo-sub">The random value of today</p><pre data-salt></pre></div>
  <p class="demo-sub" style="margin-top: 1rem">What the database knows, last 6 rows</p>
  <ul class="demo-list"></ul>
  <p class="demo-note">This is the real calculation, SHA-256 cut to 16 characters. It runs in your browser with two made-up visitors.</p>
</div>

Once the random value is gone, nobody can make the old codes again, not even me. The optional backup skips that table on purpose, because a saved value would undo all of this.

The price is that Ana on Monday and Ana on Tuesday are two different visitors. Pagepulse can't tell you how many people come back next week. Two people with the same browser in the same office also look like one person.

## The page view you closed too early

A view is easy to count, because it happens when the page opens. How long somebody reads is harder: you only know it when they leave, and at that moment the browser stops the page.

So the script doesn't wait for the end. Each time the tab gets hidden, it sends the reading time and the scroll depth so far with `sendBeacon`, a small request that the browser finishes even after the page is gone. If the reader comes back, it sends a higher number later, and the database keeps the highest:

```sql
-- shortened
UPDATE events
SET engaged_ms = MAX(COALESCE(engaged_ms, 0), ?1)
WHERE id = ?3 AND visitor_hash = ?5;
```

The clock only runs while the tab is visible. A tab that stays open behind 20 others doesn't become your best article.

![Reading time, scroll depth and the way through the site, with made-up traffic](reading.webp)

## When is it a spike?

Nobody wants to check a dashboard every day. An email on the day when something happens is better. The rule is 3 times a usual day, but what is a usual day? Suppose somebody shared a post two weeks ago:

<div class="demo" id="demo-spike">
  <p class="demo-title">Page views per day</p>
  <div class="demo-controls"><label><span>Views in the last 24 hours: <b data-today>180</b></span><input type="range" min="0" max="320" step="5" value="180"></label></div>
  <div class="demo-bar"><label><input type="checkbox" checked> There was one very busy day two weeks ago</label></div>
  <div class="demo-stats" aria-live="polite">
    <div><span>With the median (Pagepulse)</span><strong data-median></strong><span data-median-note></span></div>
    <div><span>With the average</span><strong data-average></strong><span data-average-note></span></div>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">Made-up traffic of a site that is older than two weeks, with the real rule: 28 days before, at least 50 views, at least 3 times the usual day.</p>
</div>

With an average, one good day hides the next one for a whole month. The median is the day in the middle after you sort them, so a single peak doesn't move it. A new site gets no such email in its first two weeks, because there is no usual day yet. After an email the site stays silent for 48 hours, because the second day of a peak isn't news.

## What it costs

One page view writes about 7 rows: the event, its indexes and the counters. The free plan has 100,000 writes per day, so it's enough for around 14,000 page views. The hourly check for spikes and long reports use the read limit, and with emails on a site can reach that one earlier, at around 7,000 views per day.

Above that you need the paid Workers plan, or a tool that is made for big sites.
