---
title: Estimating Bus Arrivals From a Month of GPS Data
date: 2026-12-26
description: My bus map used to assume that every bus drives 20 km/h. Now it knows how long each part of the road really takes, and it learns again every week.
categories: [log]
tags: [javascript, rust, sqlite]
images: [/posts/estimating-bus-arrivals-from-gps-data/og.png]
---
[BDG Transit](https://bdgtransit.risanb.com) shows where the city buses in Bandung are, and in how many minutes the next one reaches your stop. The first part is easy, the buses have GPS. The second part was basically a guess: the distance along the line, divided by 20 km/h.

There is no official timetable to compare it with. But I have been saving the position of every bus since October, around 400,000 new positions per day. So I finally used them.

![The next buses at one stop, with made-up plates](board.webp)

## 20 km/h is wrong in both directions

Pick a line, and drag the slider through the day:

<link rel="stylesheet" href="/posts/estimating-bus-arrivals-from-gps-data/demos.css">
<div class="ba not-prose" id="demo-day">
  <p class="ba-title">Minutes from the first stop to the last one</p>
  <div class="ba-controls">
    <label><span>Line</span><select disabled><option value="K4">K4, Terminal Leuwipanjang to UNPAD Dipatiukur</option><option value="K5">K5, Jatinangor to UNPAD Dipatiukur</option><option value="K3">K3, Baleendah to BEC</option><option value="K2">K2, Alun-alun Bandung to Kota Baru Parahyangan</option></select></label>
    <label><span>The bus leaves at <b data-time>17:00</b></span><input type="range" min="0" max="62" value="48" disabled></label>
  </div>
  <div class="ba-stats" aria-live="polite" aria-atomic="true">
    <div><span><i class="ba-key" style="background: var(--one)"></i>At 20 km/h</span><strong data-one>35 min</strong></div>
    <div><span><i class="ba-key" style="background: var(--two)"></i>Measured</span><strong data-two>54 min</strong></div>
  </div>
  <div class="ba-chart"></div>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Leaves at</th><th>At 20 km/h</th><th>Measured</th></tr></thead><tbody></tbody></table></details>
  <p class="ba-note">Usual times from 27 November to 24 December 2026.</p>
</div>

K4 crosses the middle of the city, and after 6 in the morning it's slower than 20 km/h. K5 spends half of its way on the toll road at around 50 km/h, so it's faster all day. One number can't be right for both.

## From dots to minutes

A nightly job turns the dots into something useful: which bus passed which stop, and when. Four weeks of that is more than 1.1 million passages. The time between two stops is then just a subtraction.

The average of those times is not good enough though. A bus that breaks down between two stops can pull the average up for the whole month, and a GPS jump can do the opposite. So I sort the times, and drop the slowest and the fastest 10% first:

```javascript
function trimmedMean(values) {
  const cut = Math.floor(values.length * 0.1);
  const kept = values.toSorted((a, b) => a - b).slice(cut, values.length - cut);

  return kept.reduce((sum, value) => sum + value, 0) / kept.length;
}
```

Every part of the road gets five of these numbers: early morning, morning peak, midday, afternoon peak and evening. Some parts have only a few buses in the early morning, and three buses don't say much. That's why the average of the whole day always counts as 20 extra buses:

```javascript
function usualSeconds(inBand, allDay) {
  if (inBand.length === 0) {
    return allDay;
  }

  return (inBand.length * trimmedMean(inBand) + 20 * allDay) / (inBand.length + 20);
}
```

With 3 buses the result stays close to the average of the day. With 300 buses those 20 barely matter. And a part with fewer than 10 passages in the whole four weeks simply keeps the old 20 km/h.

## Walk the line with a clock

To get the minutes for your stop, the page starts at the bus and adds up the parts until it reaches you. The clock moves with it. For a bus that leaves at 14:50, the first parts use the midday times, and every part that it enters after 15:00 uses the afternoon peak. Simplified, with everything in seconds:

```javascript
let elapsed = 0;

for (const part of partsBetween(bus, stop)) {
  elapsed += part.seconds[bandAt(now + elapsed)];
}
```

All of it runs in your browser. The measured times are one small JSON file, built into the page.

## Is it really better?

It's easy to fool yourself here, because a month of data predicts that same month very well. So I let it learn only from the four weeks until 21 December, and then replayed 23 and 24 December, from 5 in the morning until 9 in the evening, as if they were live. That gave me almost 25,000 estimates to compare with the time when the bus really came:

| Average error | 20 km/h | Measured |
| --- | --- | --- |
| All buses, 23 December | 6.5 min | 4.6 min |
| All buses, 24 December | 7.3 min | 5.6 min |
| Only the next bus, 23 December | 3.4 min | 2.6 min |
| Only the next bus, 24 December | 4.3 min | 3.6 min |

For the next bus, 4 out of 5 estimates are now at most 3 minutes off.

One thing is not in that table. For about 1 in 10 estimates the bus didn't show up at the stop within two hours. Maybe it turned around early, or went back to the depot. A better speed doesn't help with that.

## The last bus is not an average

The same data also answers another question: when does the last bus leave? My first version was wrong here, and this mistake is worse than being a few minutes off. If I say 21:00 and the last bus left at 20:02, you walk home.

Each dot is the last K2 bus of one night, from its first stop in Kota Baru Parahyangan:

<div class="ba not-prose" id="demo-last">
  <p class="ba-title">When did the last bus leave?</p>
  <div class="ba-controls">
    <label><span>The time must be safe on <b data-share>50%</b> of the nights</span><input type="range" min="50" max="100" step="5" value="50" disabled></label>
  </div>
  <div class="ba-stats" aria-live="polite" aria-atomic="true">
    <div><span>The site would say</span><strong data-last>20:55</strong></div>
    <div><span>You would miss it on</span><strong data-missed>14 of 28 nights</strong></div>
  </div>
  <div class="ba-chart"></div>
  <details><summary>Show the times as a table</summary><table><thead><tr><th>Last bus at</th><th>Nights</th></tr></thead><tbody></tbody></table></details>
  <p class="ba-note"><i class="ba-dot"></i>you catch the bus &nbsp; <i class="ba-dot ba-dot--missed"></i>it already left. 28 nights, from 27 November to 24 December 2026.</p>
</div>
<script type="module" src="/posts/estimating-bus-arrivals-from-gps-data/demos.js"></script>

There was a bus around 20:02 on every single night. Often another one follows much later, but you can't plan with that. So the site takes a time that was safe on at least 85% of the nights, and rounds it down to 5 minutes. A bus that comes later is a nice surprise.

The other filters are just as boring, and just as important:

- **Only buses that start near the beginning and drive most of the line.** An empty bus on its way to the depot passes the stops too.
- **Only days that were recorded almost without a gap.** A gap in the recording looks exactly like a night without buses.
- **Only normal days.** When there were less than three quarters of the usual trips, the day doesn't count.

When there isn't enough left after that, the site shows no time at all. One direction of K6 is still like that.

## Nobody has to run it

Traffic changes, so numbers from last month get old. I tested that too. My first eight days of data, from October, were about half a minute worse in December than the four fresh weeks. Not dramatic, but it would only get worse.

So now it runs on its own. The recorder lives in a small container at home with 128 MB of memory, and every week a Rust program there calculates everything again from the last four weeks. It pushes two JSON files to GitHub, which runs the tests and compares them with the old ones. If something looks strange, the old numbers stay and I get an email. If not, the site is deployed again.

## What it still can't do

It knows the usual traffic, not the traffic of right now. When there is an accident on Jalan Soekarno-Hatta, the estimate is too optimistic until the bus gets through. The buses that just drove there already know about it, so that's probably the next thing to try.

You can see it at [bdgtransit.risanb.com](https://bdgtransit.risanb.com). The site is in Indonesian, but the minutes are the same.
