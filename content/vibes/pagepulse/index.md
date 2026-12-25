---
title: Pagepulse
searchTitle: 'Pagepulse: Web Analytics without Cookies'
tagline: Web analytics without cookies, on a database that you own.
caption: You see how many people came, what they read and where they came from, and you never need a cookie banner. It runs in your own Cloudflare account, and the free plan is enough for around 7,000 views a day. This site uses it too.
intro: Pagepulse shows how many people visit a website, what they read and where they come from. There is no cookie, so there is no cookie banner. This site uses it too. Unless you block it, it has just counted your visit to this page, and it has no idea who you are.
featured: 1
date: 2026-09-22
group: Tools
url: https://pagepulse.risanb.com/
repo: https://github.com/risan/pagepulse
cover: ./cover.webp
coverAlt: The homepage, with made-up traffic for an example blog
features:
  - name: Who came by
    text: Visitors, sources and countries for all your sites in one place.
    shot: ./dashboard.webp
    alt: The dashboard, with made-up traffic for an example blog
  - name: What they read
    text: Which posts people finish, and which one they open next.
    shot: ./reading.webp
    alt: Reading time, scroll depth and the way through the site, with made-up traffic
  - name: Plain sentences
    text: It tells you what changed, such as a new source of visitors.
  - name: Views and likes
    text: A counter and a like button for your readers, like the ones on my posts.
  - name: It writes to you
    text: A report every Monday, and an email on a very busy day.
stack:
  - name: TypeScript
    use: The server part.
  - name: JavaScript
    use: The script on your site, about 2 KB.
  - name: Vue
    use: The dashboard and its globe.
  - name: SQLite
    use: Your own database. Cloudflare runs it and calls it D1.
call: Free and open source. The free plan of Cloudflare is enough for around 7,000 views a day.
---
## Counting people without knowing them

To count visitors you have to recognize a second visit, and that's what the cookie is normally for. Pagepulse mixes the IP address and the browser name with a random value instead, and only keeps a short code. The same browser on the same network gets the same code all day. At midnight UTC the random value is thrown away.

Let Ana and Budi open a few pages, then go to the next day:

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

Once the random value is gone, nobody can make the old codes again, not even me. The price is that Ana on Monday and Ana on Tuesday are two different visitors, and two people with the same browser in one office look like one. I think that's fair.

## The page you closed too early

A view is easy to count, because it happens when the page opens. How long somebody reads is harder. You only know it when they leave, and at that moment the browser stops the page.

So the script doesn't wait for the end. Each time you hide the tab, it sends what it knows so far, and the highest number wins. The clock only runs while you can see the page, so a tab that stays open behind 20 others doesn't become my best article.

## When is it a spike?

An email when a post takes off is nice. The rule is 3 times a usual day, but what is a usual day? Suppose somebody shared a post two weeks ago:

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

With an average, one good day hides the next one for a whole month. The median is the day in the middle after you sort them, so a single peak doesn't move it.

## Where it stops

It can't tell you how many people come back next week. And one page view writes about 7 rows to the database, so a big site needs the paid plan, or a bigger tool.
