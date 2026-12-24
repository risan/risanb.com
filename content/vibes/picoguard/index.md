---
title: PicoGuard
tagline: Blocks ads and trackers for every device at home, with about 16 MB of memory.
intro: Point your router at PicoGuard once, and most ads disappear on every phone, TV and laptop in the house. It answers the question "where is this site?", and for ads, trackers and malware it just says no. I wanted it to run on an old board with 256 MB of memory, so I got a bit obsessed with bytes.
featured: 2
date: 2026-10-24
group: Tools
url: https://picoguard.risanb.com/
repo: https://github.com/risan/picoguard
cover: ./cover.webp
coverAlt: The homepage, where Pico stops the ads at the door
features:
  - name: See the day
    text: What was asked, what was blocked, and by whom.
    shot: ./dashboard.webp
    alt: The dashboard, with the last 24 hours of queries
  - name: Ask why
    text: Search the log, then block or allow a name with one click.
    shot: ./query-log.webp
    alt: The query log
  - name: Bring your lists
    text: AdGuard, hosts files, plain domains and a few more formats.
    shot: ./lists.webp
    alt: Block lists, your own rules, and a check for a single name
  - name: Catches disguises
    text: A tracker can't hide behind a subdomain of the site you visit.
  - name: Encrypted
    text: It asks other servers over DoH or DoT.
  - name: Safe updates
    text: If the new version doesn't answer, the old one comes back.
before:
  when: College
  text: We programmed an Intel 8085, a processor that sees 64 KB of memory and nothing more. After that, 24 extra bytes for each of 450,000 names look like a lot.
stack:
  - name: Rust
    use: One binary, for x86_64 and ARM boards.
  - name: Tokio
    use: All network work on a single thread.
  - name: hyper and rustls
    use: Encrypted DNS and the status page.
  - name: xxHash
    use: Turns each blocked name into a number.
call: Free and open source. Made for the old board in your drawer.
---
## A list without the names

A good blocklist has around 450,000 names. But PicoGuard never has to show you the list. It only has to answer one question: is this name on it?

For that you don't need the name, only a number that is made from it. So it turns every name into a number and throws the text away:

<div class="demo" id="demo-memory">
  <p class="demo-title">Memory for the blocklist</p>
  <div class="demo-controls">
    <label><span>Names on the list: <b data-count>450,000</b></span><input type="range" min="50000" max="1000000" step="50000" value="450000"></label>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">Only the plain names. The first bar assumes 19 characters per name, the average of the <a href="https://github.com/hagezi/dns-blocklists">HaGeZi Pro</a> list.</p>
</div>

The last bar is my favourite trick. When you sort random numbers, the neighbours start with the same digits. Write those down once for the whole group, and each name only needs 6 bytes.

## Is this name blocked?

A rule for `doubleclick.net` must also block `ads.g.doubleclick.net`. So PicoGuard looks for the name, then the name without its first part, and so on. Try your own:

<div class="demo" id="demo-lookup">
  <p class="demo-title">Is this name blocked?</p>
  <div class="demo-controls"><label><span>Name</span><input type="text" value="ads.g.doubleclick.net" maxlength="80" autocapitalize="off" autocomplete="off" spellcheck="false"></label></div>
  <div class="demo-bar"><button type="button">stats.g.doubleclick.net</button><button type="button">app-measurement.com</button><button type="button">risanb.com</button></div>
  <p aria-live="polite"><b data-result></b></p>
  <ul class="demo-list"></ul>
  <p class="demo-note">The demo knows 5 rules and uses a simpler hash than PicoGuard, but the steps are the same.</p>
</div>

Can two names have the same number? Yes, with a chance of about 1 in 10 trillion per lookup. I can live with that.

## The answer sheet

Being small doesn't help if it blocks the wrong things. AdGuard Home is what most people use, so it became the answer sheet: 16 popular lists and 13.5 million queries went through both. They gave the same answers, except for a few cases where PicoGuard differs [on purpose](https://github.com/risan/picoguard/blob/main/docs/adguard-home.md).

Then I replayed 52,137 real queries against numa, another small DNS blocker:

| | PicoGuard | numa |
| --- | --- | --- |
| Memory after the replay | 16 MB | 45 MB |
| CPU time | 8 s | 66 s |
| Start until it blocks | 1 s | 20 s |

These are from the first version, on a normal PC. I haven't measured it on an ARM board yet.

## What it can't do

No DNS blocker can remove the video ads on YouTube, because they come from the same address as the video. There are also no settings per device.
