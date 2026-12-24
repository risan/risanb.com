---
title: Reksadana ID
tagline: Every Indonesian mutual fund in one table, joined from sources that disagree on the names.
intro: Reksa dana is the Indonesian word for a mutual fund. Many apps show their prices, but each one knows only a part of the funds, and each one uses its own names. Reksadana ID puts 4,560 funds in one table and gives the data away.
date: 2021-01-06
group: Open data
url: https://reksadana.risanb.com/
repo: https://github.com/risan/reksadana-id
cover: ./cover.webp
coverAlt: 4,560 dots, one for each fund, move from three clouds into one table
features:
  - name: One table
    text: Prices, size and costs of every fund, from several sources.
    shot: ./explorer.webp
    alt: The fund table, with the active funds first
  - name: Compare up to 5
    text: Funds next to stock indices, gold, crypto or currencies.
    shot: ./compare.webp
    alt: A money market fund, the Jakarta index and gold in one chart
  - name: Costs from the prospectus
    text: The audited expense ratio, read from the PDF of the fund.
  - name: Free files and an API
    text: CSV, JSON and ZIP, without a key or a login.
  - name: Two languages
    text: Every page is in Indonesian and in English.
before:
  when: '2021'
  text: This started as a tiny API for fund prices, and I typed every line of it. I rebuilt it in October 2026, and this time the question was a harder one. Are these two the same fund?
stack:
  - name: Astro
    use: Builds every page and every API file ahead of time.
  - name: Node.js
    use: The scrapers use only what is built in, except for reading PDFs.
  - name: GitHub Actions
    use: Runs the scrapers each morning and commits what changed.
  - name: uPlot
    use: Draws the price charts.
call: Free, without a key or an account. It doesn't tell you what to buy.
---
## One fund, three names

Take one money market fund. Bareksa calls it Danapathi, Bibit calls it Shinhan, and on Kontan it is still Demina. The company behind it changed its name, and not everyone updated the list.

So how do you know that they are the same? A fund has something that is very hard to copy by accident: its price, every working day, with four decimals. Pick a fund on Kontan and look for the one that fits:

<div class="demo" id="demo-twin">
  <p class="demo-title">Find the twin of Danapathi Money Market Fund</p>
  <div class="demo-bar"><button type="button" data-fund="star">STAR MONEY MARKET KELAS UTAMA</button><button type="button" data-fund="maybank">SYARIAH MAYBANK MONEY MARKET FUND 2</button><button type="button" data-fund="bahana">Bahana Likuid Plus</button><button type="button" data-fund="demina">DEMINA MONEY MARKET FUND</button></div>
  <p aria-live="polite"><b data-result></b></p>
  <table><thead><tr><th>2026</th><th>Bareksa</th><th>Kontan</th><th>Equal?</th></tr></thead><tbody></tbody></table>
  <p class="demo-note">Real prices in rupiah, from the data of 24 December 2026. Kontan keeps two decimals, so both sides are rounded to two. The site compares many more days than these eight.</p>
</div>

Most funds are easier. 3,468 links come from the name. The price made 489 more.

![The result: one page, with the other names below the title](names.webp)

## When the price lies

There is a trap. One fund can have a class A and a class B with exactly the same price, and they are still two products. So a different letter or currency blocks the link, even when every price is equal. In the last run, 51 links were refused.

I prefer it that way around. Two pages for one fund is a bit ugly. One page that mixes the prices of two funds is wrong.

## The database is a folder

There is no database. Every morning at about 5, the scrapers write CSV files to Git, and the whole site is built again. Git keeps the history, and static files on Cloudflare cost nothing. But the free plan takes 20,000 files, and "one file for everything" adds up fast:

<div class="demo" id="demo-files">
  <p class="demo-title">Make it fit</p>
  <div class="demo-controls"><label><span>Funds: <b data-funds>4,560</b></span><input type="range" min="1000" max="8000" step="40" value="4560"></label></div>
  <div class="demo-bar"><label><input type="checkbox" checked> Indonesian page</label><label><input type="checkbox" checked> English page</label><label><input type="checkbox" checked> JSON</label><label><input type="checkbox" checked> Price CSV</label><label><input type="checkbox" checked> Fund size CSV</label></div>
  <p aria-live="polite"><b data-files></b> <span data-status></span></p>
  <div class="demo-chart"></div>
  <p class="demo-note">Only the files per fund. The home page, fonts and the rest are not counted.</p>
</div>

So the two CSV files are not files anymore. A small Worker makes them from the JSON when someone asks. [Saham ID](/vibes/saham/) and [FX](/vibes/fx/) work the same way.

## What it is not

There is no live price, because a fund has one price per day anyway. The numbers come from other sites, so check the prospectus before you use them for money. Some of the "open in" links have my referral code.
