---
title: Wilayah ID
searchTitle: 'Wilayah ID: Region Codes of Indonesia'
tagline: Every region of Indonesia and its official code, from 38 provinces down to 83,762 villages.
intro: Wilayah is the Indonesian word for a region. Every province, regency, district and village has an official code, and my other datasets by region use it. Wilayah ID has all of them with postal codes, population and borders, on a map and as files.
date: 2026-12-25
group: Open data
url: https://wilayah.datatins.com/
repo: https://github.com/risan/wilayah-id
cover: ./cover.webp
coverAlt: A map of Indonesia made of small squares, with one province marked, next to the words 38 provinces
features:
  - name: From province to village
    text: Click the map to go one level down.
    shot: ./map.webp
    alt: The map of Indonesia, coloured by people per square kilometre
  - name: A page for every regency
    text: Codes, postal codes, population and area, with a list of its villages.
    shot: ./region.webp
    alt: The page of Kota Bandung, with its codes, numbers and villages
  - name: One long list
    text: From provinces to islands, with search and a CSV button.
    shot: ./list.webp
    alt: The list of regencies and cities
  - name: Borders to draw
    text: The villages of each regency as TopoJSON.
  - name: Free files and an API
    text: CSV and JSON, without a key or a login.
stack:
  - name: Python
    use: Reads the decree and the other sources, then checks the totals.
  - name: Astro
    use: Builds every page and the JSON files ahead of time.
  - name: Vue
    use: The map, the search and the list.
call: Free, without a key. It is not a government site, so check the documents for official matters.
---
## A very long PDF

The codes come from one decree of the Ministry of Home Affairs. It is a PDF of 4,428 pages, so a program reads the tables from it. The amendment to the decree is a scan. Luckily it changes one thing, four islands that move from North Sumatra to Aceh, and those are written into the program by hand.

How do you know that it read them right? The decree counts itself. It says how many villages each district, regency and province has, so the check counts my rows and compares. All of them are equal, up to the total of 83,762 villages.

## Sumba, bigger than its province

The decree makes mistakes too. It prints Sumba, one island, as 100,891 km². The whole province of East Nusa Tenggara, with Sumba in it, has 46,378. There is a 0 where the thousands separator belongs, on 17 large islands:

<div class="demo" id="demo-island">
  <p class="demo-title">Can this island be that big?</p>
  <div class="demo-bar" data-islands></div>
  <p>The decree prints <b data-printed></b> km².</p>
  <div class="demo-bar"><button type="button" data-fix aria-pressed="false">Fix the typing error</button></div>
  <div class="demo-chart"></div>
  <p aria-live="polite" data-verdict></p>
  <p class="demo-note">Areas from Kepmendagri 300.2.2-2138/2025. The area of a province is the sum of its regencies.</p>
</div>

I fix what is clearly a typing error, 105 values in total, and keep the printed one next to each. Some names have a space after every letter, like "A m m a t". About 15 others differ from the new name in a remark of the same decree. Those stay as printed, because the ministry can decide that, not me.

## One number, two provinces

Statistics Indonesia (BPS) has its own codes. Often they are the same digits without the dots, until you reach Papua:

<div class="demo" id="demo-codes">
  <p class="demo-title">Which province is this?</p>
  <div class="demo-bar" data-codes></div>
  <div class="demo-split" aria-live="polite">
    <div class="demo-box"><p class="demo-sub">For Home Affairs, <b data-code></b> is</p><p><b data-home></b></p></div>
    <div class="demo-box"><p class="demo-sub">For BPS, <b data-code></b> is</p><p><b data-bps></b></p></div>
  </div>
</div>

Codes also move. When Papua was split in 2022, Merauke went from 91.01 to 93.01, and an old code in your database doesn't complain. So there is a table of 12,834 changes since 2017.

## What it can't do

Changes after June 2025 are not in it. Postal codes are matched by name, because the post office has no region codes, and without a safe match the field is empty. The borders are simplified, so please don't settle a land dispute with them.
