---
title: PagePatrol
searchTitle: 'PagePatrol: Analytics, Uptime and Errors'
tagline: Visitors, downtime and errors of all your websites, in one small program on your own server.
caption: Who came, is it up, and what broke? Most people need three tools for that. PagePatrol is one file of 8.6 MB with one database file, and it needs about 3 MB of memory. This site uses it too.
intro: A website has one owner with three questions. Who came, is it up, and what broke? PagePatrol answers all of them in one dashboard, without cookies. This site uses it too. Unless you block it, it has just counted your visit to this page, and it has no idea who you are.
featured: 1
date: 2026-12-27
group: Tools
url: https://pagepatrol.risanb.com/
repo: https://github.com/risan/pagepatrol
cover: ./cover.webp
coverAlt: The homepage, where Patch counts the visitors and repairs what a bug breaks
features:
  - name: Who came
    text: Visitors, sources, pages and countries, and how fast each page really is.
    shot: ./traffic.webp
    alt: The traffic report, with made-up numbers for an example website
  - name: What broke
    text: Errors as issues, with your own file names and the steps before.
    shot: ./errors.webp
    alt: One issue, with the line in the source code and what the visitor did before
  - name: All your websites
    text: A check every minute for each one that you choose.
    shot: ./street.webp
    alt: Five example websites as houses in one street, from the homepage
  - name: It writes to you
    text: Every Monday, and when something is down or breaks.
  - name: Ask your assistant
    text: Claude or ChatGPT can read the numbers and the errors through MCP.
stack:
  - name: Rust
    use: The whole program, one file for Linux. Nearly all the work happens on one thread.
  - name: SQLite
    use: Everything that it knows, in one file.
  - name: Vue
    use: The dashboard, packed into the program.
call: Free and open source. It needs a small Linux server with an HTTPS address, and a mail server if you want the emails.
---
## Good numbers can lie

[Pagepulse](/vibes/pagepulse/) counted my visitors and [Ooops!](/vibes/ooops/) collected my errors. Both did their job, and still I had to open two dashboards to find out what happened on one website. Here is a day on a made-up one. Something went wrong twice. Can you see it in the traffic?

<div class="demo" id="demo-day">
  <p class="demo-title">One day of a small shop</p>
  <div class="demo-bar"><span><i class="demo-key" style="background: var(--one)"></i>Page views</span><span><i class="demo-key" style="background: var(--two)"></i>Clicks on "Buy"</span></div>
  <div class="demo-chart"></div>
  <div class="demo-bar"><label><input type="checkbox" data-uptime> Show uptime</label><label><input type="checkbox" data-errors> Show errors</label></div>
  <p aria-live="polite" data-story></p>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Hour</th><th>Page views</th><th>Clicks on "Buy"</th><th>Errors</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">Made-up numbers. In PagePatrol these are three reports in one menu, not one chart.</p>
</div>

The second one is the expensive one. The traffic looks great, and nobody can buy anything.

## Is it down, or is it me?

An email about a broken website is only useful when it's true. One slow answer is no news. And when my own server loses its internet, all websites look down at the same moment. Try to get an email:

<div class="demo" id="demo-uptime">
  <p class="demo-title">One check every minute</p>
  <div class="demo-bar"><button type="button" data-good>It answers</button><button type="button" data-bad>It doesn't answer</button><button type="button" data-ten>10 more of the last one</button></div>
  <div class="demo-bar"><label><input type="checkbox" data-online checked> The server of PagePatrol has internet</label></div>
  <div class="demo-marks" aria-hidden="true"></div>
  <p aria-live="polite" data-state style="margin-top: 12px; font-weight: 600"></p>
  <div class="demo-box" style="margin-top: 12px"><p class="demo-sub">Your inbox</p><ul class="demo-list" data-inbox></ul></div>
  <p class="demo-note">The rules are the real ones: three failed checks in a row, and at least 30 minutes between two emails that a website is down.</p>
</div>

When a check fails, PagePatrol also tries `one.one.one.one`, and if that is silent, `dns.google`. When neither answers, it's me, and nothing is written down.

## Six floppy disks

My server runs other things too, so this one has to be a quiet neighbour. At rest it takes about 3 MB of memory. A big report gets its own thread, one at a time, and when it's done, its memory is gone as well. In the largest one that I measured, with 200,000 page views and likes, it was 12.4 MB at most.

The program itself is 8.6 MB, with the dashboard inside. That fits on six floppy disks.

## Where it stops

There is one owner and one password, so no teams. It sees your websites from one place only. And when PagePatrol itself is down, it can't write to you, so let a free service from outside keep an eye on it.

<style>
  #demo-uptime .demo-marks { display: flex; gap: 3px; height: 30px; margin-top: 14px; }
  #demo-uptime .demo-marks i { flex: 1 1 0; max-width: 14px; border-radius: 3px; background: var(--rule); }
  #demo-uptime .demo-marks .good { background: var(--three); }
  #demo-uptime .demo-marks .bad { height: 60%; align-self: end; background: var(--two); }
  #demo-uptime .demo-marks .unknown { height: 20%; align-self: end; background: var(--ink-muted); }
</style>
