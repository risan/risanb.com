---
title: APBD
searchTitle: 'APBD: Budgets of Every Region of Indonesia'
tagline: The budget of every province, city and regency in Indonesia since 2011.
intro: APBD is the Indonesian name for the yearly budget of a province, a city or a regency. The site shows where the money of each region comes from and what it pays for, with numbers from the Ministry of Finance.
date: 2026-12-27
group: Open data
url: https://apbd.datatins.com/
repo: https://github.com/risan/apbd
cover: ./cover.webp
coverAlt: A map of Indonesia below the words Rp 39 of 100 for the staff
features:
  - name: A map of every region
    text: Staff pay, own income, investment, or spending per person.
    shot: ./map.webp
    alt: A map of Indonesia, next to a list of regions by their share of staff pay
  - name: One page per region
    text: Income and spending, next to what is typical elsewhere.
    shot: ./region.webp
    alt: The budget of Kota Bandung for 2025
  - name: Two regions side by side
    text: Totals, shares and numbers per person.
    shot: ./compare.webp
    alt: Kota Bandung and Kota Surabaya compared in one table
  - name: The village fund
    text: The Dana Desa of each village in 2025 and 2026.
  - name: Free CSV and JSON
    text: The plan and the real numbers of each budget, without a key.
stack:
  - name: Astro
    use: Builds every page and the JSON API ahead of time.
  - name: Vue
    use: The map, the region search and the comparison.
  - name: Node.js
    use: Downloads the reports of the ministry and stops when the parts do not add up.
call: Free, without a key. The numbers belong to the Ministry of Finance, which asks for permission before commercial use.
---
## Bigger is not more

The first thing you see in a budget is a very large number. Alone, it says little. Compare two places of very different size in three ways:

<div class="demo" id="demo-compare">
  <p class="demo-title">Spending in 2025</p>
  <div class="demo-bar" data-pairs><button type="button" value="cities">Two cities</button><button type="button" value="regencies">Two regencies</button></div>
  <div class="demo-bar" data-views><button type="button" value="total">In total</button><button type="button" value="person">Per person</button><button type="button" value="hundred">Of each Rp100</button></div>
  <div class="demo-split" data-regions></div>
  <p aria-live="polite" style="margin-top: 10px" data-summary></p>
  <p class="demo-note">Real spending of 2025 from the <a href="https://djpk.kemenkeu.go.id/portal/data/apbd">Portal Data SIKD</a> of DJPK, Ministry of Finance, and the population of December 2024. The shares are rounded, so they can add up to Rp99.</p>
</div>

In 2025, Kota Surabaya spent about 20 times as much as Kota Sabang, and it has about 70 times as many people. Regions with few people often look high per person. So a high number is a question, not a verdict.

## The report that does not fit

Regions send their reports to the ministry, and its portal shows what they send, also when something is wrong. There are too many to check by hand. But a budget has a useful rule: the money that is left at the end of a year is the start of the next one.

<div class="demo" id="demo-check">
  <p class="demo-title">Does this report fit?</p>
  <div class="demo-bar" data-cases></div>
  <table><tbody></tbody></table>
  <p aria-live="polite" style="margin-top: 10px"><b data-result></b> <span data-why></span></p>
  <p class="demo-note">A made-up region, in billions of rupiah, with the limits that the site uses. The site also compares a report with the years around it.</p>
</div>

Every report goes through checks like these. The site hides the numbers of one that fails and keeps a [public list](https://apbd.datatins.com/csv/doubtful.csv), with 312 plans and reports on it today. A small mistake can still pass.

## The lines changed

In 2016 the lines of the budget changed. Until 2015 staff pay was two lines, direct and indirect, and today it is one. Lines that mean the same got one id, so that years can be compared.

## What it can't do

A year is final from October of the next one, so 2026 shows the plan. The plan is usually the first budget of the year, and real spending can pass 100% of it. Amounts are not adjusted for inflation. The reports of 2023 look preliminary. The six parts of Jakarta have no budget of their own. And do not add a province to its cities, because some money would count twice.

<style>
  #demo-compare .demo-box > strong { display: block; margin: 4px 0 6px; font-size: 20px; }
  #demo-compare .demo-track { height: 8px; border-radius: 4px; background: var(--paper); }
  #demo-compare .demo-track i { display: block; height: 100%; border-radius: 4px; background: var(--two); }
</style>
