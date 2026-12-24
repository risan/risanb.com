---
title: BiayaSekolah
tagline: Tells parents in Indonesia how much to save every month for school.
intro: School in Indonesia can be expensive, and the fees go up every year. BiayaSekolah (school costs) turns all of that into one number, how much to put aside each month, from playgroup to university. It works in Indonesian and English, and it's free.
date: 2026-12-20
group: Web apps
url: https://biayasekolah.risanb.com/en/
cover: ./calculator.webp
coverAlt: Three questions on the left, and the amount to save on the right
features:
  - name: An answer right away
    text: The page opens with an example, and the amount changes with every answer you give.
  - name: Up to 6 children
    text: Each child has their own schools, and one pot of savings pays for everybody.
  - name: A real school
    text: Pick a school by name, or type the fees from its brochure.
  - name: Ideas when it's too much
    text: It shows what you would save with, for example, a public junior high.
  - name: Year by year
    text: A table with what goes in, what is paid and what is left.
  - name: No account
    text: The plan stays in your browser, or travels in a link that you share.
stack:
  - name: Astro
    use: A static page for each school, stage and city, so search engines can read them.
  - name: Vue
    use: The calculator and the forms.
  - name: Tailwind CSS
    use: The styles.
  - name: Cloudflare Workers
    use: Serves the pages. Its own code only runs when somebody sends in a newer fee.
  - name: D1 and KV
    use: Keep the newer fees that parents send, until I check them.
---
## Why not just divide it?

The first idea is simple. Add up all the bills, divide by the number of months, done. For a two-year-old who goes to ordinary private schools, that's about 4.5 million rupiah a month.

That number is wrong in two ways. The savings earn something while they wait, so you need less. But the bills don't come evenly either. Fees rise every year and the entrance fees come in big lumps, so an average can be fine at the end and still leave you with nothing in the middle.

So the calculator plays the whole plan, month by month. There is one pot. Money goes in, bills go out, and what is left grows a bit. The answer is the smallest amount with which the pot never runs dry. Here it is 3,370,000 rupiah. Try to save a bit less:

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

Then move the growth to 2%, about what a bank deposit gives now after tax, and the pot is empty too early. You would need 4.24 million instead. The 8% is an assumption, not a promise, so you can change it, and the site explains where each rate comes from.

Sometimes the hard part comes early. Set the growth back to 8% and choose public schools. Now the amount is set by playgroup and kindergarten, because primary school is free. After that the pot is so far ahead that you can stop in November 2039, eight years before the last bill. The site tells you that month too.

## The bill that comes too soon

One case broke this idea. Private schools often collect the entrance fee about eight months before the first day. Say 11.5 million is due next month. By the rule above you save 5.75 million now and 5.75 million next month, and then you go on like that for years, because it's one fixed amount. Correct, and completely useless.

So a big bill that is due within a year isn't in the monthly amount at all. It's shown separately, as money that you should have ready. The answer is now two numbers instead of one, but both of them make sense.

## 469 schools, and how sure I am

A calculator is only as good as its prices. I collected the fees of 469 schools and universities in 15 countries, because some parents plan for a university abroad.

![Compare schools by stage and place, cheapest first](fees.webp)

Each figure has its source, its school year and a level of confidence. Fees from the school itself are marked as official, and an old price is raised to today's level before it's used.

Prices go out of date quickly, so parents can send me a newer brochure. Their browser first turns the photo into a small new picture, because a photo from a phone often contains the place where it was taken. I don't need to know that. And nothing changes on the site until I have checked it.

## The link is the plan

There is no account and no database of plans. When you copy a link, the whole plan is packed into the part after the `#`. Browsers never send that part to the server, so I can't see your plan even if I wanted to. The price is a long and ugly link, and everybody who has it can read the plan.

## What it isn't

It's an estimate, not financial advice. Nobody knows what a school will cost in 2044. It also doesn't know about scholarships, a second job or a bad year on the stock market. Use it to get a feeling for the size of the number, then ask the school.
