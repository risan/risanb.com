---
title: Biaya Hidup
searchTitle: 'Biaya Hidup: Cost of Living in Indonesia'
tagline: What food, wages, rent and fuel cost in the cities of Indonesia.
intro: Biaya hidup is Indonesian for the cost of living. The site puts food prices, minimum wages, inflation, rent, fuel and more next to each other, city by city. Most of it comes from government offices and official surveys, and you can download it.
date: 2026-12-25
group: Open data
url: https://biayahidup.datatins.com/
repo: https://github.com/risan/biaya-hidup
cover: ./cover.webp
coverAlt: A map of Indonesia made of small squares, larger where rice costs more, from Rp12,000 to Rp45,000 a kilo
features:
  - name: Food prices by day
    text: Rice, eggs, chicken, chili and more, from two official surveys.
    shot: ./chili.webp
    alt: The price of green bird's eye chili over one year
  - name: What a family needs
    text: My estimate for each city and regency, with every step.
    shot: ./living-wage.webp
    alt: A map of the estimate, next to how it is calculated
  - name: Compare two cities
    text: Wages, rent and prices side by side.
    shot: ./compare.webp
    alt: Jakarta Pusat and Surabaya in one table
  - name: Inflation since 1979
    text: By month. It starts with 16 cities, and today it has 150 and every province.
  - name: Free files and an API
    text: CSV, JSON and ZIP, without a key.
stack:
  - name: Astro
    use: Builds all pages and data files ahead of time.
  - name: Vue
    use: The maps, charts and comparisons.
  - name: Node.js
    use: The collectors that fetch the numbers and check them before they are saved.
call: Free, without an account. It is not a government site, and my estimate is not an official number.
---
## The day chili got 25% cheaper

Bank Indonesia asks the price of food in traditional markets. On the evening of 24 December 2026, its average for green bird's eye chili was Rp56,650 a kilo, 25% lower than the day before. Great news for sambal, the chili paste that goes on everything. Except that only 26 cities had reported, and they were the cheaper ones.

<div class="demo" id="demo-chili">
  <p class="demo-title">Did chili get cheaper?</p>
  <div class="demo-bar">
    <button type="button" value="reported">Who reported</button>
    <button type="button" value="same">Same cities on both days</button>
    <button type="button" value="kept">Keep the last price</button>
  </div>
  <div class="demo-stats" aria-live="polite">
    <div><span>24 December, per kg</span><strong data-average></strong><span data-cities></span></div>
    <div><span>Since 23 December</span><strong data-change></strong></div>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">One dot per city, hollow when it did not count. The line is the average: first per province, then over the provinces. Prices from the PIHPS survey of Bank Indonesia.</p>
</div>

So on my site a missing city keeps its last price, for at most 14 days. Typing errors of the source are left out too, about 1 price in 35,000.

## What does a family need?

The government publishes the cost of a decent life, one number per province. I wanted one for each of the 514 cities and regencies, so the site makes its own estimate with the method of the Asia Floor Wage Alliance. It prices a healthy diet of 11 foods, feeds two adults and two children, and says that food is 45% of what the family needs.

<div class="demo" id="demo-family">
  <p class="demo-title">Compare two places</p>
  <div class="demo-controls">
    <label><span>First</span><select data-first></select></label>
    <label><span>Second</span><select data-second></select></label>
    <label><span>Food is <b data-share>45%</b> of all needs</span><input type="range" min="30" max="60" step="1" value="45"></label>
  </div>
  <div class="demo-stats" aria-live="polite">
    <div><span data-name="0"></span><strong data-need="0"></strong><span data-wage="0"></span></div>
    <div><span data-name="1"></span><strong data-need="1"></strong><span data-wage="1"></span></div>
  </div>
  <details><summary>Show the food of one adult for a day</summary><table><thead><tr><th>Food</th><th>Grams</th><th>First</th><th>Second</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">Market prices of November 2026 from the SP2KP survey of the Ministry of Trade, and the minimum wages of 2027. The need is for a family per month, the minimum wage for one worker.</p>
</div>

It gives odd pairs. In Wonogiri a family needs more than in Semarang, and the minimum wage there is a third lower. Move the 45% and see how much it does. That is why the site shows every step, so you can disagree with the right one.

## What it can't do

The estimate only looks at food prices, so a place with cheap food and high rent looks cheap. Inflation tells you how fast prices rise, not how high they are. And the rent numbers don't say how large the houses are, so I don't compare them in percent.
