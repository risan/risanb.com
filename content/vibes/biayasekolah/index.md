---
title: BiayaSekolah
tagline: Tells parents in Indonesia how much to save every month for school.
intro: School in Indonesia can be expensive, and the fees go up every year. BiayaSekolah (school costs) turns twenty years of bills into one number, how much to put aside each month. It works in Indonesian and English, and it's free.
date: 2026-12-20
group: Web apps
url: https://biayasekolah.risanb.com/en/
cover: ./cover.webp
coverAlt: A child climbs the costs of 20 school years, from playgroup to university
features:
  - name: One number
    text: It opens with an example, and changes with every answer you give.
    shot: ./calculator.webp
    alt: Three questions on the left, and the amount to save on the right
  - name: Real schools
    text: The fees of 469 schools and universities, with the source of each one.
    shot: ./fees.webp
    alt: Compare schools by stage and place, cheapest first
  - name: Up to 6 children
    text: Each with their own schools, and one pot for everybody.
  - name: When it's too much
    text: See what you save with, for example, a public junior high.
  - name: No account
    text: The plan stays in your browser, or travels in a link that you share.
before:
  when: '2020'
  text: I got tired of scrolling through my expenses on a phone, so I built a small app on top of my own Google Sheet. That one tells me where the money went. This one looks the other way.
  url: /posts/web-app-to-track-expense-on-google-sheets/
  link: The old post
stack:
  - name: Astro
    use: A page for each school, stage and city.
  - name: Vue
    use: The calculator.
  - name: Tailwind CSS
    use: The styles.
  - name: Cloudflare Workers
    use: Serves it, and takes in the newer fees that parents send.
call: Free, without an account. It opens with an example, so you don't have to type anything first.
---
## Why not just divide it?

Add up all the bills, divide by the number of months, done. For a two-year-old who goes to ordinary private schools, that's about 4.5 million rupiah a month.

That number is wrong in two ways. The savings earn something while they wait, so you need less. But the bills come in big lumps, so you can be fine at the end and still have nothing in the middle.

So the calculator plays the whole plan, month by month, and looks for the smallest amount with which the pot never runs dry. Here it is 3,370,000 rupiah. Try to save a bit less:

<div class="demo" id="demo-pot">
  <p class="demo-title">Find the smallest amount that works</p>
  <div class="demo-bar"><button type="button" value="public">Public</button><button type="button" value="private">Ordinary private</button><button type="button" value="premium">Top private</button><button type="button" value="international">International</button></div>
  <div class="demo-controls">
    <label><span>Age of the child: <b data-age-value>2</b></span><input type="range" min="0" max="12" value="2" data-age></label>
    <label><span>Savings grow each year by: <b data-growth-value>8%</b></span><input type="range" min="0" max="12" value="8" data-growth></label>
  </div>
  <div class="demo-controls"><label><span>You save each month: <b data-saving-value>Rp 3,370,000</b></span><input type="range" min="0" max="6740000" step="10000" value="3370000" data-saving></label></div>
  <div aria-live="polite">
    <p style="font-weight: 600" data-result></p>
    <p class="demo-sub" data-soon></p>
  </div>
  <div class="demo-chart"></div>
  <div class="demo-bar"><button type="button" data-reset>Set the smallest amount</button></div>
  <details><summary>The same as a table, in millions of rupiah</summary><table><thead><tr><th>Year</th><th>Saved</th><th>Paid</th><th>Left</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">Same rules and typical fees as the site, for one child born in December. School fees rise 10% a year and university fees 6%, counted from December 2026.</p>
</div>

Now move the growth to 2%, about what a bank deposit gives after tax, and you need 4.24 million instead. The 8% is an assumption and not a promise, so you can change it.

Then go back to 8% and try the public schools. Primary school is free there, so you can stop saving in November 2039, eight years before the last bill.

## The bill that comes next month

One case broke this idea. Say an entrance fee of 11.5 million is due next month. By the rule above you save 5.75 million now, 5.75 million next month, and then go on like that for years. Correct, and completely useless.

So a big bill that is due soon is shown separately, as money that you should have ready. The answer is now two numbers instead of one, but both of them make sense.

## The link is the plan

There is no account and no database of plans. The whole plan is packed into the link, in the part that browsers never send to a server. So I can't see your plan even if I wanted to.

## What it isn't

It's an estimate, not financial advice. Nobody knows what a school will cost in 2044. Use it to get a feeling for the size of the number, then ask the school.
