---
title: BDG Transit
searchTitle: 'BDG Transit: Live Bus Map of Bandung'
tagline: Shows where the city buses in Bandung are right now, and when the next one comes.
intro: Bandung has city buses with GPS, but a rider at the stop only wants to know one thing, when is the next one here? BDG Transit answers that for all 8 routes of Metro Jabar Trans. It is not an official app, and the site is in Indonesian.
date: 2026-10-16
group: Apps
url: https://bdgtransit.risanb.com/
cover: ./cover.webp
coverAlt: The bus routes of Bandung with buses on them, and a small van that changes its paint next to the minutes of the next bus. Map data © OpenStreetMap contributors
features:
  - name: Live buses
    text: On the map and on a line, with the minutes to each of the 344 stops.
    shot: ./route.webp
    alt: Corridor 4 with its live buses, and the minutes to each stop
  - name: Angkot by color
    text: Pick the colors of the van that you see, and it finds the route.
    shot: ./angkot.webp
    alt: Green with a yellow stripe, 4 angkot routes match
  - name: Follow your ride
    text: Say where you get off, and it counts the stops for you.
  - name: Local trains
    text: The timetable, starting from the current time.
  - name: No account
    text: Your favorite stops stay in the browser.
before:
  when: '2018'
  text: Somebody in a PHP Facebook group asked how to follow a user on a map, and my answer became a post with one moving dot. This is the same dot, in a bus.
  url: /posts/track-user-location-google-maps/
  link: The old post
stack:
  - name: Astro
    use: A page for every route and stop.
  - name: Vue
    use: The live parts on top.
  - name: MapLibre
    use: The map, with free tiles from OpenFreeMap.
call: Free, without an account. Even from far away it's nice to watch the buses go around.
---
## A dot is not a bus

GPS gives you a dot. To say "4 minutes", you need to know which way that dot is going. Both directions often use the same street, so a bus that just passed your stop and a bus that is about to arrive can be at the same place on the map.

There are two clues: the sign on the bus, when it has one, and the direction in which it drives. Drag the bus around, or turn it:

<div class="demo" id="demo-direction">
  <p class="demo-title">Which way is this bus going?</p>
  <div class="demo-split" style="margin-top: 12px; align-items: center">
    <div class="demo-chart" style="margin: 0" tabindex="0" role="application" aria-label="Map of corridor 4. The arrow keys move the bus."></div>
    <div>
      <div class="demo-controls" style="display: grid; margin-top: 0">
        <label><span>Place on the street</span><input type="range" min="0" max="100" value="78" data-place></label>
        <label><span>Heading: <b data-degrees>10°</b></span><input type="range" min="0" max="355" step="5" value="10" data-heading></label>
        <label><span>Sign on the bus</span><select><option value="">Nothing</option><option>UNPAD Dipatiukur</option><option>Terminal Leuwipanjang</option></select></label>
      </div>
      <div aria-live="polite">
        <p style="font-size: 18px; font-weight: 600" data-result></p>
        <p data-next></p>
        <p class="demo-sub" style="margin-top: 6px" data-reason></p>
      </div>
    </div>
  </div>
  <p class="demo-note">The lines and stops are real, the bus is not, and it always drives 20 km/h here. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>
</div>

A bus that fits no line isn't shown on the route at all. I'd rather miss a bus than promise one that drives away from you.

The minutes come from the buses themselves. Four weeks of recorded trips tell how long each part of the road takes at that time of the day. In an unusual traffic jam that is still too optimistic, so the distance is always next to it. [How that works](/posts/estimating-bus-arrivals-from-gps-data/) is a story of its own.

## One connection for everybody

The bus server isn't mine. If every visitor opened their own connection, a busy morning would be a lot of traffic for somebody else:

<div class="demo" id="demo-relay">
  <p class="demo-title">Who connects to the source?</p>
  <div class="demo-controls"><label><span>People with the page open: <b data-people>12</b></span><input type="range" min="0" max="40" value="12"></label></div>
  <div class="demo-bar"><button type="button" value="direct">Everybody on their own</button><button type="button" value="relay">Through one relay</button></div>
  <p aria-live="polite">Connections to the source: <b data-count>12</b></p>
  <div class="demo-chart"></div>
  <p class="demo-note">A drawing of the idea, nothing here is connected to the real buses.</p>
</div>

The relay remembers the newest position of each bus and passes it on. When the last visitor leaves, it closes the connection and goes to sleep.

## The green one with the yellow stripe

An angkot is a small shared minivan that goes everywhere. People in Bandung know them by their paint, not by their number, so the search starts with the colors. The little van in the logo is one too, and it changes its paint while you look.

There is no official list of these colors online. I collected 206 routes from public sources and photos, and found the colors for 104 of them.

## What it can't do

It depends on data that I don't control, so it can stop working on any day. And the trains only follow the timetable, so a late train still looks on time.
