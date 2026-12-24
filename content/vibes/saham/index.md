---
title: Saham ID
tagline: Prices, dividends and company reports for every stock in Indonesia, as a table and as files.
intro: Saham is the Indonesian word for a stock. The prices are public, but a price list alone gives you the wrong story, because companies cut their shares in pieces, pay dividends and report their profit in an odd way. Saham ID collects the numbers of all 946 active stocks, repairs the history, and shows its work.
date: 2026-12-20
group: Open data
url: https://saham.risanb.com/
repo: https://github.com/risan/saham-id
cover: ./stocks.webp
coverAlt: All active stocks in one table, with the trend of the last 3 months
features:
  - name: The whole exchange
    text: 946 active stocks, 45 that left the exchange, and 57 indices.
  - name: Raw or adjusted
    text: Each chart can show the price as it was traded, or without splits and dividends.
  - name: Company reports
    text: Revenue, profit, assets and debt from the filings since 2025, with a link to each one.
  - name: Who owns it
    text: How many shares are held by banks, funds and people, local and foreign, for each month.
  - name: Compare with the market
    text: Put stocks and indices on one chart that starts at 100.
stack:
  - name: Astro
    use: Builds the pages and the JSON API ahead of time.
  - name: Vue and TanStack Table
    use: The stock table, with sorting, filters and hidden columns.
  - name: GitHub Actions
    use: Collects the new prices every day and commits them.
  - name: Cloudflare Workers
    use: Serves the files, and makes the CSV files from the JSON when you ask for one.
  - name: uPlot
    use: The price and volume charts.
---
## The bank that lost 79% in one night

On 12 October 2021 one share of BCA, a large Indonesian bank, cost Rp 36,600. The next day it was Rp 7,525. That was not a crash. The bank had cut each share into five, so everyone had five times as many shares, each worth a fifth.

This is called a split, and a chart that doesn't know about it is useless. Dividends do the same thing, just smaller: on the day a dividend goes out, the price drops by about that amount. You didn't lose that money, it's in your account.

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

## Work backwards

The calculation starts at today's price and goes back in time. At each split it multiplies by one fifth, or whatever the split was. At each dividend it takes off the part of the price that was paid out. Simplified:

```javascript
if (split) {
  factor *= split.denominator / split.numerator;
}

if (dividend) {
  factor *= (close - dividend.amount) / close;
}
```

The price for this is that history is never finished. The next dividend changes every adjusted price before it, back to the first day. So for the prices from the exchange I only store what was really traded, and calculate the rest again on each build.

And there is a seam. The prices from the exchange start in January 2020. Everything older comes from Yahoo Finance, which has already undone the splits, and has its own idea of the dividends. Glue them together and you get a jump. So the two are compared on the first shared day, and the old part is scaled until it fits.

![The page of one stock, with a switch between the adjusted and the raw price](bbca.webp)

## A year is not four quarters

The P/E ratio is the price of a share divided by the profit per share of one year. But the reports count from January. The report of September has nine months in it, the one of March only three. Use the latest report as it is, and every stock looks very expensive in spring:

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

The trick is to borrow the missing months from last year. When last year's report is not there, the site uses the last full year. And when a number makes no sense, for example a profit per share that is more than 10 times off, the ratio stays empty. An empty cell is better than a wrong one.

The files themselves have their own surprises. A report "in millions" sometimes also divides the profit per share by a million, so 271 rupiah arrives as 0.000271.

![A stock against the Jakarta index, both starting at 100](compare.webp)

## Where it stops

The prices are from the end of the day, not live. Company reports only go back to 2025. The names of the big shareholders are mostly missing, since the source only gives totals. And it's not advice, only numbers.

The data lives in Git and the site is rebuilt every day. How that works, and what it costs, is on the page of [Reksadana ID](/vibes/reksadana/).
