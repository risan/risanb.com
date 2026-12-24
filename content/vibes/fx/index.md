---
title: FX
tagline: Exchange rates for 187 currencies, some long gone, with the oldest from 1791.
intro: How many dollars was a British pound when Napoleon was still an officer? FX knows. It's an open dataset of exchange rates with 28 currencies that don't exist anymore, plus gold, silver, Bitcoin and Ether. Look through it in the browser, call the API, or just download the files.
date: 2026-12-20
group: Open data
url: https://fx.risanb.com/
repo: https://github.com/risan/fx
cover: ./cover.webp
coverAlt: The price of one pound in dollars since 1791, drawn like an old banknote
features:
  - name: Any pair
    text: Pick a base, and see every currency for as long as both existed.
    shot: ./currencies.webp
    alt: The currency table. Any currency can be the base
  - name: Honest history
    text: When a country cuts two zeros, the chart has a break and says why.
    shot: ./syrian-pound.webp
    alt: The Syrian pound, with a note about the two zeros it lost
  - name: Money that is gone
    text: The German mark, the lira and 26 others, until their last day.
  - name: Every value has a source
    text: And a day without a rate stays empty.
  - name: Free API
    text: JSON and CSV without a key, or everything in a ZIP file.
before:
  when: '2021'
  text: I made a small API that read the rupiah rates from the website of one Indonesian bank. It had one source and one opinion. This one has several, and they don't always agree.
  url: https://github.com/risan/bni-exchange-rates
  link: The old code
stack:
  - name: Astro
    use: Builds all pages and API files ahead of time.
  - name: Vue and uPlot
    use: The table and the long charts.
  - name: GitHub Actions
    use: Asks all sources for new rates twice a day.
  - name: Cloudflare Workers
    use: Only serves files. There is no server code at all.
call: Free, without a key. These are reference rates, not what your bank gives you.
---
## News or nonsense?

A rate that jumps by a factor of 100 overnight must be a mistake. Except when it isn't. These are real rows, and most of them are from the first version of the dataset. Can you tell?

<div class="demo" id="demo-jump">
  <p class="demo-title">Did this really happen?</p>
  <p class="demo-sub" style="margin-top: 10px" data-name></p>
  <ul class="demo-list"></ul>
  <div class="demo-bar"><button type="button">It's real</button><button type="button">The data is broken</button><button type="button" disabled>Next</button></div>
  <p aria-live="polite" data-why></p>
</div>

All of the broken ones were published for a few hours. Every row had a valid date and a positive number, so the checks were green. A check of the format can't see that a number is in the wrong unit.

That source is gone now, and there is a gate before each update. When a calculated rate doubles or halves in one day, nothing is published until I have looked at it.

## 34,782 pairs in 186 files

With 187 currencies there are 34,782 ways to ask "how much is this in that". Storing them all would be silly. So there is one file per currency, against the US dollar. The dollar itself needs none. Every other pair is one division in your browser:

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

## Who is right?

For the same day, several sources can have a rate, and they don't agree exactly. So there is a fixed order: the Bank for International Settlements first, then the European Central Bank, then the IMF, and last the calculated rates of [Frankfurter](https://frankfurter.dev/). The first one that has the day wins, and its name goes into the row.

Some sources don't allow commercial use, so check the [sources page](https://fx.risanb.com/sources/) before you build something with it.
