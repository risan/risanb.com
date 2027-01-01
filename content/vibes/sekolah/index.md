---
title: Sekolah
searchTitle: 'Sekolah: Find and Compare Indonesian Schools'
tagline: 557,895 schools of Indonesia, with an empty field where the answer can't be right.
intro: Sekolah is the Indonesian word for school. The site has every open school of the education ministry, from playgroups to senior high schools, with students, teachers and accreditation where there is a number. SD is primary school, SMP junior high, and SMA and SMK are senior high.
date: 2026-12-30
group: Open data
url: https://sekolah.datatins.com/
repo: https://github.com/risan/sekolah
cover: ./cover.webp
coverAlt: A map of Indonesia made of small squares, larger where there are more schools, next to the words 557,895 schools
features:
  - name: Compare regencies
    text: Class size, students per teacher, accreditation and private schools.
    shot: ./map.webp
    alt: The map of students per class in primary schools
  - name: Every school in a region
    text: Filter the list, and see the schools on a map.
    shot: ./list.webp
    alt: The schools of Kota Bandung, in a table and on a map
  - name: Next to the average
    text: Each regency next to the numbers of all of Indonesia.
    shot: ./region.webp
    alt: The numbers of Kota Bandung next to those of Indonesia
  - name: Search by name
    text: Or by the national school number, or a region.
  - name: Free downloads
    text: CSV files and one ZIP, without a key.
stack:
  - name: Node.js
    use: Collects the schools once a month, and publishes nothing when a total jumps.
  - name: Astro
    use: Builds the pages from the CSV files.
  - name: Vue
    use: The maps, lists and search.
call: Free, without an account. Phone numbers and email addresses of schools are left out on purpose.
---
## 6,300 schools on one small island

The data of the ministry gives a school a point on the map. One point holds more than 6,300 schools from all 38 provinces, mostly playgroups and kindergartens. It is on Masakambing, a small island in the Java Sea. I don't know why. Another 108 stand in the building of the ministry in Jakarta.

<div class="demo" id="demo-points">
  <p class="demo-title">Where do these schools belong?</p>
  <div class="demo-bar">
    <button type="button" value="sea">The island</button>
    <button type="button" value="ministry">The ministry</button>
    <button type="button" value="mirror">The island, without the minus</button>
  </div>
  <p aria-live="polite"><b data-result></b> <span data-about></span></p>
  <div data-map></div>
  <p class="demo-note">Each line goes from the shared point to the middle of a regency that has schools there. From the download of 31 December 2026, data of the Ministry of Primary and Secondary Education.</p>
</div>

## Empty is better than wrong

So a point has to prove itself. It must be inside the district of the school, and schools of more than two villages in that district can't share it. Try the rule:

<div class="demo" id="demo-rule">
  <p class="demo-title">Does this school get a point?</p>
  <p class="demo-sub" style="margin-top: 10px">The point of the school is</p>
  <div class="demo-bar" data-where>
    <button type="button" value="village">In its village</button>
    <button type="button" value="district">Elsewhere in its district</button>
    <button type="button" value="outside">Outside its district</button>
  </div>
  <p class="demo-sub">Schools of how many villages have exactly this point?</p>
  <div class="demo-bar" data-villages>
    <button type="button" value="1">1</button>
    <button type="button" value="2">2</button>
    <button type="button" value="3">3 or more</button>
  </div>
  <div class="demo-box" aria-live="polite"><p><b data-verdict></b></p><p class="demo-sub" data-why></p></div>
</div>

About one school in four ends up without a point. For SD, SMP, SMA and SMK it is one in ten. Numbers work the same way: more than 60 students per class is probably a mistake, so the field is empty.

## One ministry, two lists

The ministry has a list of schools and a register, and they don't agree. The district pages of the register leave out some open schools, so thousands were looked up one by one, and 270 missing ones came back.

The register also calls 4,047 schools merged, and the site leaves them out. But on 31 December 2026, 655 of them still reported students, 39,353 together. Some may still teach under their old name. I can't tell which from here.

## What it can't do

Madrasah and other religious schools belong to another ministry, which only gives totals. Their students are empty here, not zero. Accreditation can be old, and a school that neither list knows is still missing.
