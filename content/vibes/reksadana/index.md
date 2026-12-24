---
title: Reksadana ID
tagline: Every Indonesian mutual fund in one table, joined from sources that disagree on the names.
intro: Reksa dana is the Indonesian word for a mutual fund. Many apps and sites show their prices, but each one knows only a part of the funds, and each one uses its own names. Reksadana ID puts 4,560 funds in one table and gives the data away as files. It started in 2021 as a tiny API, and I rebuilt it in October 2026.
date: 2021-01-06
group: Open data
url: https://reksadana.risanb.com/
repo: https://github.com/risan/reksadana-id
cover: ./explorer.webp
coverAlt: The fund table, with the active funds first
features:
  - name: One record per fund
    text: Prices, fund size, costs, allocation and documents of several sources, under one ID.
  - name: Compare up to 5
    text: Put funds next to stock indices, gold, crypto or currencies, all in rupiah if you want.
  - name: Costs from the prospectus
    text: The audited expense ratio, read from the PDF of the fund itself.
  - name: Free files and an API
    text: CSV, JSON and ZIP, without a key or a login.
  - name: Retired IDs keep working
    text: When two records turn out to be one fund, the old address sends you to the right page.
  - name: Two languages
    text: Every page is in Indonesian and in English.
stack:
  - name: Astro
    use: Builds every page and every API file ahead of time.
  - name: GitHub Actions
    use: Runs the scrapers each morning and commits what changed.
  - name: Cloudflare Workers
    use: Serves the files. A small script picks the language and makes the CSV of a single fund.
  - name: Node.js
    use: The scrapers use only what is built in, except for reading PDFs.
  - name: uPlot
    use: Draws the price charts.
  - name: Paraglide
    use: The Indonesian and English texts.
---
## One fund, three names

Take one money market fund. Bareksa calls it Danapathi, Bibit calls it Shinhan, and on Kontan it is still Demina. The company behind it changed its name, and not everyone updated the list.

So how do you know that they are the same fund? The names don't tell you. But a fund has something that is very hard to copy by accident: its price. A fund publishes one price per unit on every working day, with four decimals. Pick a fund on Kontan and look for the one that fits:

<div class="demo" id="demo-twin">
  <p class="demo-title">Find the twin of Danapathi Money Market Fund</p>
  <div class="demo-bar"><button type="button" data-fund="star">STAR MONEY MARKET KELAS UTAMA</button><button type="button" data-fund="maybank">SYARIAH MAYBANK MONEY MARKET FUND 2</button><button type="button" data-fund="bahana">Bahana Likuid Plus</button><button type="button" data-fund="demina">DEMINA MONEY MARKET FUND</button></div>
  <p aria-live="polite"><b data-result></b></p>
  <table><thead><tr><th>2026</th><th>Bareksa</th><th>Kontan</th><th>Equal?</th></tr></thead><tbody></tbody></table>
  <p class="demo-note">Real prices in rupiah, from the data of 24 December 2026. Kontan keeps two decimals, so both sides are rounded to two. The site compares many more days than these eight.</p>
</div>

![The result: one page, with the other names below the title](names.webp)

Most funds are easier. 3,468 links come from the name. The price made 489 more, for funds where the names alone were not enough.

## When the price lies

One equal price proves nothing. Between two funds of the same company, the rules ask for at least three equal days. Values such as 1,000 don't count, because so many funds start there. When the company has another name, like here, it takes at least ten days and a second fund that moved in the same way. And when a new fund only has one or two days to compare, the site links it only if no other fund could be the match.

There is also a trap. A fund can have several classes, and they often have exactly the same price from the day they start. Kelas A and Kelas B would look like perfect twins. So a different class letter, a different number at the end of the name or a different currency blocks the link, even when every price is equal. Only a link that I wrote down by hand can skip these rules. The same goes for two equal names with prices that are too far apart. In the last run, 51 links were refused.

I prefer it that way around. Two pages for one fund is a bit ugly. One page that mixes the prices of two funds is wrong.

## The database is a folder

There is no database and no server that collects the data. Every morning at about 5, GitHub Actions runs the scrapers and writes CSV files to the repository. If something changed, it commits. Cloudflare sees the commit and builds the whole site again: the pages, the JSON, the ZIP files.

I like this for data that changes once a day. Git keeps the history, so I can see on which day a number changed. When a step that joins the funds fails, there is no commit, and the site just stays at yesterday. And static files on Cloudflare cost nothing.

But there is a limit. The free plan takes 20,000 files per deploy, and "one file for everything" adds up fast:

<div class="demo" id="demo-files">
  <p class="demo-title">Make it fit</p>
  <div class="demo-controls"><label><span>Funds: <b data-funds>4,560</b></span><input type="range" min="1000" max="8000" step="40" value="4560"></label></div>
  <div class="demo-bar"><label><input type="checkbox" checked> Indonesian page</label><label><input type="checkbox" checked> English page</label><label><input type="checkbox" checked> JSON</label><label><input type="checkbox" checked> Price CSV</label><label><input type="checkbox" checked> Fund size CSV</label></div>
  <p aria-live="polite"><b data-files></b> <span data-status></span></p>
  <div class="demo-chart"></div>
  <p class="demo-note">Only the files per fund. The home page, fonts and the rest are not counted.</p>
</div>

The two CSV files hold nothing that is not in the JSON. So they are not files anymore: a small Worker makes them from the JSON when someone asks. The build stops itself at 19,000 files, before Cloudflare does.

The other price is the repository. The data folder is 232 MB now, and it only gets bigger. [Saham ID](/vibes/saham/) and [FX](/vibes/fx/) work the same way.

![A money market fund, the Jakarta index and gold in one chart](compare.webp)

## What it is not

It doesn't tell you what to buy, and there is no live price: a fund has one price per day anyway. The numbers come from other sites, so check the prospectus before you use them for money. Some of the "open in" links have my referral code.
