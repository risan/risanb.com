---
title: Country
searchTitle: 'Country: Facts and Flags of Every Country'
tagline: Facts about 250 countries and territories, and all 262 flag emoji, as open data.
intro: It started in 2018 as a small list of flag emoji. Now it is a site with the capital, population, area, currency and more of every country and territory, in English and Indonesian.
date: 2018-12-05
group: Open data
url: https://country.datatins.com/
repo: https://github.com/risan/country-flag-emoji-json
cover: ./cover.webp
coverAlt: A map of the world below the words 250 countries, territories
features:
  - name: One big table
    text: Every country and territory, to search, filter and sort.
    shot: ./table.webp
    alt: The table of countries, with capital, population, area and currency
  - name: A page for each
    text: With a map, the population since 1960 and the leaders.
    shot: ./page.webp
    alt: The page of Indonesia, with its map and population
  - name: All 262 flags
    text: Copy the emoji, or the address of the SVG image.
    shot: ./flags.webp
    alt: The flags in a grid, each with its code
  - name: A world map
    text: Density, population, area and the change in 10 years.
  - name: Free files and an API
    text: JSON and CSV, without a key.
before:
  when: '2018'
  text: The first version was a small npm package, country-flag-emoji-json, with the flags and nothing else. It was downloaded more than 45,000 times in 2026, and it is still there.
  url: https://www.npmjs.com/package/country-flag-emoji-json
  link: The package on npm
stack:
  - name: Astro
    use: Builds every page and the JSON API ahead of time.
  - name: Vue
    use: The table, the map and the search.
  - name: Node.js
    use: Collects the data every week and refuses a source that lost too much.
call: Free, without a key. Names and borders follow the sources, and are not my opinion.
---
## A flag is two letters

Unicode has no Indonesian flag. It has a special letter I and a special letter D, and when they stand together, your phone draws the flag. Windows doesn't. It shows two letters. The United Kingdom is GB here, so UK gives you no flag at all. Type your own pair:

<div class="demo" id="demo-letters">
  <p class="demo-title">Two letters, one flag</p>
  <div class="demo-controls"><label><span>Two letters</span><input type="text" value="ID" maxlength="2" autocapitalize="characters" autocomplete="off" spellcheck="false"></label></div>
  <div class="demo-bar"><button type="button">ID</button><button type="button">GB</button><button type="button">UK</button><button type="button">EU</button><button type="button">ZZ</button></div>
  <div class="demo-split">
    <div class="demo-box"><p class="demo-sub">Your system draws</p><p data-emoji aria-hidden="true"></p><p class="demo-sub" data-points></p></div>
    <div class="demo-box"><p class="demo-sub">The picture in the data</p><img data-image alt="" width="96" height="96"></div>
  </div>
  <p aria-live="polite" style="margin-top: 10px"><b data-name></b></p>
  <p class="demo-note">Names from <a href="https://cldr.unicode.org/">Unicode CLDR</a>, pictures by <a href="https://openmoji.org/">OpenMoji</a> (CC BY-SA 4.0).</p>
</div>

Two letters make 676 pairs, and 259 of them are flags. England, Scotland and Wales work in another way: a black flag, followed by invisible letters. Because of Windows, [country-flag-emoji-json](https://www.npmjs.com/package/country-flag-emoji-json) has an SVG image for every flag, next to the emoji.

## 250 or 262?

A flag is not a country. Choose what you would count:

<div class="demo" id="demo-count">
  <p class="demo-title">What is a country?</p>
  <div class="demo-bar">
    <label><input type="checkbox" value="193" checked> UN members (193)</label>
    <label><input type="checkbox" value="4"> Palestine, Taiwan, Vatican City, Kosovo (4)</label>
    <label><input type="checkbox" value="53"> Territories, such as Greenland (53)</label>
    <label><input type="checkbox" value="12"> Other flags, such as the EU and England (12)</label>
  </div>
  <div class="demo-stats" aria-live="polite"><div><span>Your count</span><strong data-total></strong><span data-note></span></div></div>
  <p class="demo-note">The groups that the site uses.</p>
</div>

The table has the first three groups, 250 places. The flag page has all four, because Unicode has a flag for the EU and for Scotland too. Instead of deciding who is a real country, the page of each place says what it is: a UN member, a state outside the UN or a territory.

## Anyone can edit a president

The leaders come from Wikidata, which anyone can edit. So a leader is shown only when the country and the person agree. The name is the title of their Wikipedia article, which is harder to change. A new leader waits until a second run, at least six days later, finds the same. Two old entries passed all of that, so I hide them by hand.

## What it can't do

A new leader can be a week or two late. The population has one number a year, so it is not live. When no source has a value, the cell stays empty. And it takes no side on borders.

<style>
  #demo-letters [data-emoji] { font-size: 72px; line-height: 1.4; }
  #demo-letters img { display: block; margin: 6px 0; }
  #demo-letters img[hidden] { display: none; }
  #demo-count .demo-bar { flex-direction: column; align-items: flex-start; }
</style>
