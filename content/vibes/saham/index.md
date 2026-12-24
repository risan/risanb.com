---
title: Saham ID
tagline: Prices, dividends and company reports for every stock in Indonesia, as a table and as files.
intro: Saham is the Indonesian word for a stock. The prices are public, but a price list alone tells you the wrong story. Saham ID collects the numbers of all 946 active stocks, repairs the history, and shows its work.
date: 2026-12-20
group: Open data
url: https://saham.risanb.com/
repo: https://github.com/risan/saham-id
cover: ./cover.webp
coverAlt: The price of BBCA falls by 79% in one night, until you undo the split
features:
  - name: The whole exchange
    text: 946 active stocks, 45 that left, and 57 indices.
    shot: ./stocks.webp
    alt: All active stocks in one table, with the trend of the last 3 months
  - name: One stock
    text: The price, the profit and who owns it.
    shot: ./bbca.webp
    alt: The page of one stock, with a switch between the adjusted and the raw price
  - name: Against the market
    text: Put stocks and indices on one chart that starts at 100.
    shot: ./compare.webp
    alt: A stock against the Jakarta index, both starting at 100
  - name: Company reports
    text: Revenue, profit and debt since 2025, with a link to each filing.
  - name: Free files
    text: The same numbers as JSON and CSV.
before:
  when: '2021'
  text: My first version was an API that passed on the daily numbers of another website. This one keeps its own history, so it can also repair it.
  url: https://github.com/risan/indonesia-stock-exchange
  link: The old code
stack:
  - name: Astro
    use: Builds the pages and the JSON API ahead of time.
  - name: Vue and TanStack Table
    use: The stock table.
  - name: GitHub Actions
    use: Collects the new prices every day and commits them.
  - name: Cloudflare Workers
    use: Serves the files, and makes the CSV when you ask for it.
call: Free, without a key or an account. Only numbers, not advice.
---
## The bank that lost 79% in one night

On 12 October 2021 one share of BCA, a large Indonesian bank, cost Rp 36,600. The next day it was Rp 7,525. That was not a crash. The bank had cut each share into five, so everyone had five times as many shares, each worth a fifth.

This is called a split, and a chart that doesn't know about it is useless. Dividends do the same thing, just smaller. The price drops, but the money is in your account.

<div class="demo" id="demo-adjust">
  <p class="demo-title">BBCA, June 2004 to December 2026</p>
  <div class="demo-bar"><button type="button" data-view="1">As it was traded</button><button type="button" data-view="2">Undo the splits</button><button type="button" data-view="3">Undo dividends too</button></div>
  <div class="demo-stats">
    <div><span>June 2004</span><strong data-first></strong></div>
    <div><span>23 December 2026</span><strong data-last></strong></div>
    <div aria-live="polite"><span>That is</span><strong data-times></strong></div>
  </div>
  <div class="demo-chart"></div>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Month</th><th>Traded</th><th>No splits</th><th>No dividends</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">The last price of each month. An example of the calculation, not advice.</p>
</div>

Same bank, same years, and three very different answers.

The calculation starts at today's price and works backwards. The price for this is that history is never finished, because the next dividend changes every adjusted price before it. So I only store what was really traded, and calculate the rest again on each build.

## Why every stock looks expensive in spring

The P/E ratio is the price of a share divided by the profit that belongs to that one share, for a year. But the reports count from January. The one of September has nine months in it, the one of March only three:

<div class="demo" id="demo-year">
  <p class="demo-title">Profit of BBCA, in trillion rupiah</p>
  <div class="demo-bar"><span>Latest report:</span><button type="button" data-period="Q1">March 2026</button><button type="button" data-period="Q2">June 2026</button><button type="button" data-period="Q3">September 2026</button></div>
  <div class="demo-chart"></div>
  <div class="demo-stats" aria-live="polite">
    <div><span>P/E from that report alone</span><strong data-naive></strong><span data-naive-note></span></div>
    <div><span>P/E from the last 12 months</span><strong data-real></strong><span data-real-note></span></div>
  </div>
  <p class="demo-note">From the reports of the bank, with the price of 23 December 2026.</p>
</div>

The trick is to borrow the missing months from last year. And when a number makes no sense, the ratio stays empty. One report said it was "in millions" and divided the profit per share by a million too, so 271 rupiah arrived as 0.000271.

## Where it stops

The prices are from the end of the day, not live, and the company reports only go back to 2025. The names of the big shareholders are mostly missing, since the source only gives totals.
