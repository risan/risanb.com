---
title: BDG Transit
tagline: Shows where the city buses in Bandung are right now, and when the next one comes.
intro: Bandung has city buses with GPS, but a rider at the stop only wants to know one thing, when is the next one here? BDG Transit answers that for all 8 routes of Metro Jabar Trans. It is not an official app, and the site is in Indonesian. Later I added the local trains and the angkot, the small shared minivans that go everywhere.
date: 2026-10-16
group: Web apps
url: https://bdgtransit.risanb.com/
cover: ./route.webp
coverAlt: Corridor 4 with its live buses, and the minutes to each stop
features:
  - name: Live buses
    text: Every bus of 6 corridors and 2 feeder routes, moving on the map and on a line diagram.
  - name: The next bus at your stop
    text: A board for each of the 344 stops, with the distance and the minutes for each bus.
  - name: Follow your ride
    text: Tell it which bus you are in and where you get off, and it counts the stops for you.
  - name: Angkot by color
    text: Pick the colors that you see on the van, and it finds the route.
  - name: Commuter Line
    text: The timetable of the local trains, starting from the current time.
  - name: No account
    text: Your favorite stops and routes stay in the browser.
stack:
  - name: Astro and Vue
    use: Static pages for every route and stop, with live parts on top.
  - name: Cloudflare Durable Objects
    use: One small object holds the live data for all visitors.
  - name: Server-Sent Events
    use: Push each new position to the open pages.
  - name: MapLibre GL
    use: The map, with free tiles from OpenFreeMap and my own colors.
  - name: OpenStreetMap
    use: The lines and the stops of every route.
---
## A dot is not a bus

GPS gives you a dot. To say "4 minutes", you need to know which way that dot is going, and that is harder than it sounds. Both directions of a route often use the same street. A bus that just passed your stop and a bus that is about to arrive can be at the same place on the map.

There are two clues. A bus can say where it goes, like the sign above the windshield. When it doesn't, there is still the heading, the direction in which it drives. This is corridor 4 with the same rules as the site. Drag the bus around, or turn it. The arrow keys work too:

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
  <p class="demo-note">The lines and stops are real, the bus is not. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>
</div>

The bus has to be within 150 meters of a line. When the sign says nothing, its heading may differ up to 60 degrees from the street. That looks generous. But GPS between buildings is not exact, and a bus on a roundabout points everywhere for a moment. A bus that fits no line isn't put on the route at all. I'd rather miss a bus than promise one that drives away from you.

## The minutes are simple on purpose

After that, the distance to your stop is measured along the line, not straight through the houses. Then it's divided by 20 km/h. That's all, there is no traffic data in it.

So the number is a guess, and in a traffic jam it is too optimistic. That's why the distance is always next to it. And a bus that hasn't sent its position for 10 minutes is not counted as live anymore, because an old dot is worse than no dot.

## One connection for everybody

The positions come in as a stream. If every visitor opened their own connection to the source, a busy morning would be a lot of traffic for a server that isn't mine.

<div class="demo" id="demo-relay">
  <p class="demo-title">Who connects to the source?</p>
  <div class="demo-controls"><label><span>People with the page open: <b data-people>12</b></span><input type="range" min="0" max="40" value="12"></label></div>
  <div class="demo-bar"><button type="button" value="direct">Everybody on their own</button><button type="button" value="relay">Through one relay</button></div>
  <p aria-live="polite">Connections to the source: <b data-count>12</b></p>
  <div class="demo-chart"></div>
  <p class="demo-note">A drawing of the idea, nothing here is connected to the real buses.</p>
</div>

The relay is a Durable Object, basically one small program that Cloudflare runs in one place for all visitors. It remembers only the newest position of each bus and passes every update on. When the last visitor leaves, it waits a moment, closes the connection and goes to sleep. When nobody is looking, it does nothing and costs nothing.

## Finding an angkot by its color

People in Bandung know an angkot by its paint, not by its number. You wait for the green one with the yellow stripe. So the search for angkot starts with the colors, and each result has a small drawing of the van in its own paint.

![Green with a yellow stripe: 4 angkot routes match](angkot.webp)

There is no official list of these colors online. I collected 206 routes from public sources and photos, and found the colors for 104 of them. Each route shows its sources and how sure the color is, and routes that don't run anymore are hidden by default.

## What it can't do

It depends on data that I don't control, so it can stop working on any day. There is no trip planner that combines buses, angkot and trains. And the trains only follow the timetable, so a late train still looks on time.
