---
title: PicoGuard
tagline: Blocks ads and trackers for every device at home, with about 16 MB of memory.
intro: PicoGuard is a small DNS server for the home network. Every phone, TV and laptop asks it for the address of a site, and it refuses the ones that serve ads, trackers or malware. I wanted it to run on an old board with 256 MB of memory, so most of the work went into using less.
date: 2026-10-24
group: Tools
url: https://picoguard.risanb.com/
repo: https://github.com/risan/picoguard
cover: ./cover.webp
coverAlt: The homepage, where Pico stops the ads at the door
features:
  - name: Covers the whole house
    text: You point the router at it once. There is nothing to install on the phones, TVs or consoles.
  - name: Reads any common list
    text: AdGuard, hosts files, plain domains, wildcards, dnsmasq and RPZ.
  - name: Catches disguised trackers
    text: It also checks where a name leads, so a tracker can't hide behind a subdomain of the site you visit.
  - name: Tells you why
    text: A query log you can search, and one click to block, allow or explain a name.
  - name: Encrypted upstreams
    text: It asks several servers over DoH or DoT, and moves to the next one when a server fails.
  - name: Updates that can't lock you out
    text: Releases are signed. If the new version doesn't answer, the old one comes back.
stack:
  - name: Rust
    use: One static binary, for x86_64 and ARM boards.
  - name: Tokio
    use: The async runtime, on a single thread. A small board doesn't need more.
  - name: hyper and rustls
    use: Encrypted DNS to the upstream servers, and the status page.
  - name: xxHash
    use: Turns each blocked name into a number.
  - name: Plain HTML and JavaScript
    use: The status page is built into the binary, without a framework.
---

![The dashboard, with the last 24 hours of queries](dashboard.webp)

## A list without the names

A good blocklist has around 450,000 names. A normal list of strings is an expensive way to keep them: the text is 19 characters on average, and Rust needs 24 bytes more for each string just to know where the text is.

But PicoGuard never has to show the list. It only has to answer one question: is this name on it? For that you don't need the name, only a number that is made from it. So it hashes every name to 64 bits and throws the text away.

<div class="demo" id="demo-memory">
  <p class="demo-title">Memory for the blocklist</p>
  <div class="demo-controls">
    <label><span>Names on the list: <b data-count>450,000</b></span><input type="range" min="50000" max="1000000" step="50000" value="450000"></label>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">Only the plain names. The first bar assumes 19 characters per name, the average of the <a href="https://github.com/hagezi/dns-blocklists">HaGeZi Pro</a> list.</p>
</div>

The last bar is a trick to go below 8 bytes. When you sort random numbers, the neighbours start with the same bits. So PicoGuard puts them in buckets by their first bits, stores those bits once per bucket, and keeps only 6 bytes for each name.

## One question, a few lookups

A rule for `doubleclick.net` must also block `ads.g.doubleclick.net`. So for each query PicoGuard hashes the name, then the name without its first part, and so on. Try your own:

<div class="demo" id="demo-lookup">
  <p class="demo-title">Is this name blocked?</p>
  <div class="demo-controls"><label><span>Name</span><input type="text" value="ads.g.doubleclick.net" maxlength="80" autocapitalize="off" autocomplete="off" spellcheck="false"></label></div>
  <div class="demo-bar"><button type="button">stats.g.doubleclick.net</button><button type="button">app-measurement.com</button><button type="button">risanb.com</button></div>
  <p aria-live="polite"><b data-result></b></p>
  <ul class="demo-list"></ul>
  <p class="demo-note">The demo knows 5 rules and uses a simpler hash than PicoGuard, but the steps are the same.</p>
</div>

Each line is one jump to a bucket and a look at the 20 or so numbers in it. The size of the list doesn't matter much, and that's why a slow board can keep up.

Two different names can end up with the same number, and then PicoGuard would block the wrong site. With 48 bits left to compare, the chance is about 1 in 10 trillion per lookup. I can live with that.

## The numbers

I replayed 52,137 real queries from a home network against PicoGuard and numa, another small DNS blocker, with the same lists on the same machine:

| | PicoGuard | numa |
| --- | --- | --- |
| Memory after the replay | 16 MB | 45 MB |
| CPU time | 8 s | 66 s |
| Start until it blocks | 1 s | 20 s |

These are from the first version, on x86_64. I haven't measured it on an ARM board yet.

It starts fast because it saves the finished list to disk, not the text it was made from. And it writes that file only when the list really changed, because SD cards don't like to be written all day.

![The query log: search it, then block or allow a name with one click](query-log.webp)

## Is it still correct?

Being small doesn't help if it blocks the wrong things. AdGuard Home is what most people use, so I treated it as the answer sheet: 16 popular lists and 13.5 million queries went through both engines. There was no difference in the decisions, except for a few cases where PicoGuard differs on purpose. Those are [written down](https://github.com/risan/picoguard/blob/main/docs/adguard-home.md).

![Block lists, your own rules, and a check for a single name](lists.webp)

## What it can't do

No DNS blocker can remove ads that come from the same address as the content, like the video ads on YouTube. There are also no settings per device, and it doesn't replace the DHCP server of your router.
