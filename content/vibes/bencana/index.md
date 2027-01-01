---
title: Bencana
searchTitle: 'Bencana: Disaster Data of Indonesia'
tagline: Deaths and damaged homes from disasters in every region of Indonesia, since 2013.
intro: Bencana is the Indonesian word for disaster. The site shows how many people died or went missing in every province, city and regency, and how many homes were damaged. The numbers come from BNPB, the national disaster agency.
date: 2026-12-27
group: Open data
url: https://bencana.datatins.com/
repo: https://github.com/risan/bencana
cover: ./cover.webp
coverAlt: A map of Indonesia below the words 11,392 quakes since 1973
features:
  - name: A map of the victims
    text: The dead and missing by region and year, and the damaged homes until 2023.
    shot: ./map.webp
    alt: The map of Indonesia, next to a list of the regions with the most dead and missing
  - name: Every region, year by year
    text: With the name of the big disaster behind a bad year, and its source.
    shot: ./region.webp
    alt: The page of Cianjur, where most of the dead and missing are from 2022
  - name: Strong earthquakes since 1973
    text: The ones near each region, updated every day.
    shot: ./earthquakes.webp
    alt: Earthquakes in and around Indonesia as dots on a map
  - name: Corrections in the open
    text: Every number that I changed says why.
  - name: Free CSV and JSON
    text: Without a key, on a site in Indonesian and English.
stack:
  - name: Astro
    use: Builds every page, the CSV files and the JSON API ahead of time.
  - name: Vue
    use: The map, the lists and the earthquakes month by month.
  - name: Node.js
    use: Reads the Excel files of BNPB and stops when something looks unexpected.
call: Free, without a key. It is an independent site, and not a warning service.
---
## One disaster, two rows

Sometimes one disaster is in the data of BNPB twice, for example once as a flood and again as a landslide. Add the rows, and the same people are counted twice.

I looked for these in [DesInventar](https://www.desinventar.net/), which has every disaster of BNPB's database until 2019: two entries of one region within four days, with at least 3 victims each and almost the same number. Then I checked a few of them against the news. Here are three:

<div class="demo" id="demo-once">
  <p class="demo-title">Which rows would you count?</p>
  <div class="demo-bar" data-cases></div>
  <ul class="demo-list"></ul>
  <div class="demo-stats" aria-live="polite">
    <div><span>Your count</span><strong data-yours></strong><span>dead and missing</span></div>
    <div><span>News reports of the time</span><strong data-news></strong><span data-news-what></span></div>
  </div>
  <div class="demo-bar"><button type="button" aria-pressed="false" data-reveal>What does Bencana count?</button></div>
  <p aria-live="polite" data-answer></p>
  <p class="demo-note">The rows of <a href="https://data.bnpb.go.id/">BNPB</a> (CC BY), as listed in <a href="https://github.com/risan/bencana/blob/main/data/corrections.csv">corrections.csv</a>. <a data-source rel="noopener">The news report</a>.</p>
</div>

The news does not always match a row. So the site shows BNPB's number next to mine, with the reason. Four numbers of injured people look wrong too, but I found no better ones. They stay, marked as doubtful.

## The biggest is not the strongest

Each region also lists its earthquakes. Sorting by magnitude seems obvious. But magnitude describes the earthquake at its source, not the shaking where you live. Distance and depth matter too. So the table is sorted by an estimate of the shaking:

<div class="demo" id="demo-shake">
  <p class="demo-title">How hard did it shake in Cianjur?</p>
  <div class="demo-bar" data-quakes></div>
  <div class="demo-controls">
    <label><span>Magnitude: <b data-magnitude></b></span><input type="range" name="magnitude" min="5" max="8.5" step="0.1"></label>
    <label><span>Distance from the region: <b data-km></b></span><input type="range" name="km" min="0" max="300" step="1"></label>
    <label><span>Depth: <b data-depth></b></span><input type="range" name="depth" min="10" max="300" step="5"></label>
  </div>
  <div class="demo-stats" aria-live="polite"><div><span>Estimated shaking</span><strong data-shaking></strong><span>on the Mercalli scale, higher is stronger</span></div></div>
  <p class="demo-note">Three real earthquakes from the catalogue of the <a href="https://earthquake.usgs.gov/">USGS</a>, and the formula of Allen, Wald and Worden (2012), as Bencana uses it. It does not know the ground or the length of the fault, so the real shaking can differ.</p>
</div>

The earthquake of November 2022 was only 5.6, but shallow and inside the regency. It ranks above the 7.7 of July 2006, which started 198 km away. The table also leaves out aftershocks that shook less than their main earthquake. Otherwise one series would fill the table and push older earthquakes out.

## What it can't do

A 0 means that nothing was recorded, not that nothing happened. Small disasters can be missing. There is no number of disasters, because regions count in their own way. For 2025, BNPB has numbers only by province. And this is not a site for a disaster that is happening now. For tsunami warnings, see [BMKG](https://www.bmkg.go.id/).

<style>
  #demo-once .demo-list input { accent-color: var(--two); }
</style>
