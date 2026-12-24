---
title: FX
tagline: Exchange rates for 187 currencies, some long gone, with the oldest from 1791.
intro: FX is an open dataset of exchange rates, with a site to look through it. It has 187 of them, and that includes 28 currencies that don't exist anymore, gold, silver, Bitcoin and Ether. The British pound goes back to 1791. You can use it in the browser, call the API or just download the files.
date: 2026-12-20
group: Open data
url: https://fx.risanb.com/
repo: https://github.com/risan/fx
cover: ./currencies.webp
coverAlt: The currency table. Any currency can be the base
features:
  - name: Any pair
    text: Pick any two currencies and see their rate for as long as both existed.
  - name: Money that is gone
    text: The German mark, the lira and 26 others, until their last day.
  - name: Every value has a source
    text: Each row says where it came from, and whether that is an official source.
  - name: Honest gaps
    text: A day without a rate stays empty. It never repeats yesterday's rate to look complete.
  - name: Free API
    text: JSON and CSV without a key, or everything in a ZIP file.
stack:
  - name: Astro
    use: Builds all pages and API files ahead of time.
  - name: Vue and TanStack Table
    use: The currency table on the home page.
  - name: GitHub Actions
    use: Asks all sources for new rates twice a day.
  - name: Cloudflare Workers
    use: Only serves files here. There is no server code at all.
  - name: uPlot
    use: Draws the long charts.
---
## 34,782 pairs in 186 files

With 187 currencies there are 34,782 ways to ask "how much is this in that". Storing them all would be silly. So there is one file per currency, and it only says how many units you get for 1 US dollar. The dollar itself is always 1 and doesn't need a file.

Every other pair is one division in your browser:

<div class="demo" id="demo-cross">
  <p class="demo-title">Two files, one division</p>
  <div class="demo-controls">
    <label><span>How much of this</span><select data-quote><option value="IDR" selected>IDR, Indonesian rupiah</option><option value="SGD">SGD, Singapore dollar</option><option value="MYR">MYR, Malaysian ringgit</option><option value="JPY">JPY, Japanese yen</option><option value="EUR">EUR, euro</option><option value="GBP">GBP, British pound</option><option value="AUD">AUD, Australian dollar</option><option value="USD">USD, US dollar</option><option value="XAU">XAU, ounce of gold</option></select></label>
    <label><span>for 1 of this</span><select data-base><option value="IDR">IDR, Indonesian rupiah</option><option value="SGD" selected>SGD, Singapore dollar</option><option value="MYR">MYR, Malaysian ringgit</option><option value="JPY">JPY, Japanese yen</option><option value="EUR">EUR, euro</option><option value="GBP">GBP, British pound</option><option value="AUD">AUD, Australian dollar</option><option value="USD">USD, US dollar</option><option value="XAU">XAU, ounce of gold</option></select></label>
  </div>
  <div class="demo-bar"><button type="button">Swap</button></div>
  <div class="demo-stats"><div aria-live="polite"><span data-formula></span><strong data-answer></strong><span>from the averages of December 2026 so far</span></div></div>
  <div class="demo-chart"></div>
  <details><summary>Show December of each year</summary><table><thead><tr><th>Year</th><th>Rate</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">This demo divides the monthly averages of two files, from the data of 24 December 2026. The site divides day by day, so its own monthly average can be slightly different. Before 1999 the euro is a calculated value.</p>
</div>

Put gold in there too. For the site it's just another currency, only a very expensive one.

The difficult part is old data. For almost half of the currencies, the daily rates only start in the 2020s. Before that there is often just one average per month. Dividing a single day by the average of a month gives a number that never existed. So when one side is monthly, the other side becomes a monthly average too.

## News or nonsense?

A rate that jumps by a factor of 100 overnight must be a mistake. Except when it isn't. These are real rows, and most of them are from the first version of the dataset:

<div class="demo" id="demo-jump">
  <p class="demo-title">Did this really happen?</p>
  <p class="demo-sub" style="margin-top: 10px" data-name></p>
  <ul class="demo-list"></ul>
  <div class="demo-bar"><button type="button">It's real</button><button type="button">The data is broken</button><button type="button" disabled>Next</button></div>
  <p aria-live="polite" data-why></p>
</div>

All of the broken ones were in the published data for a few hours. Every row had a valid date and a positive number, so the checks were green. A check of the format can't see that a number is in the wrong unit.

That source is gone now, and there is a gate before each update. If a rate from the main calculated source doubles or halves from one day to the next, nothing is published until I have looked at it. The real jumps, like the one in Syria, are written down in the code with their date. The gate also stops when a currency suddenly loses old rows, or when the last rate of an active one is more than two weeks old. Then the site keeps the last good version.

![The Syrian pound, with a note about the two zeros it lost](syrian-pound.webp)

I didn't divide the old Syrian rates by 100 to make a smooth line. An old pound was an old pound. The page tells you that the unit changed, and the chart has a break there.

## Who is right?

For the same day, several sources can have a rate, and they don't agree exactly. There is a fixed order: the Bank for International Settlements first, then the European Central Bank, then the IMF, and last the calculated rates of [Frankfurter](https://frankfurter.dev/). The first one that has the day wins, and its name goes into the row.

That's simple to explain, but it has a price. When a better source is a few days late, the last days come from another one and can change a little later.

## Before you use it

These are reference rates for one day, not what your bank gives you. For 115 of the 186 files, the latest value is not from an official source, and the site marks those. Some sources don't allow commercial use, so check the [sources page](https://fx.risanb.com/sources/) first.

Like [Reksadana ID](/vibes/reksadana/), it has no database: the rates are CSV files in Git, and the site is built again after each update.
