---
title: GPXTopo
tagline: Turns the GPS track of a run, ride or hike into something for your wall.
intro: You climb a mountain, and all you get is a thin line in an app. GPXTopo takes the file from your watch and makes a post, a sticker, a video or a poster out of it, with the real mountains around your route. The file never leaves your browser.
date: 2026-09-06
group: Web apps
url: https://gpxtopo.risanb.com/
cover: ./cover.webp
coverAlt: A moving wall of posters, each made from a route
features:
  - name: The studio
    text: Drop a file, choose a look, turn the mountain until it fits.
    shot: ./studio.webp
    alt: The studio with an example route
  - name: On a photo
    text: Your route and your numbers on top of your own picture.
    shot: ./photo.webp
    alt: An example route on a photo of the Tre Cime mountains
  - name: On paper
    text: Up to 18 × 24 inches at 300 DPI, ready for a print shop.
    shot: ./print.webp
    alt: An example poster of a hiking route, with the terrain in 3D
  - name: Or in your hand
    text: The terrain as a file for a 3D printer.
  - name: Moving
    text: A short video that flies along the route.
  - name: Any watch
    text: GPX, FIT, TCX, KML and GeoJSON.
before:
  when: My thesis
  text: I calculated radio links between two towers, so I know that a hill in between can ruin your day. The hills are the best part this time.
  url: /about/
  link: More about that time
stack:
  - name: Three.js
    use: The terrain, the route and the light.
  - name: TypeScript
    use: The studio, without a framework.
  - name: Astro
    use: The pages around it.
  - name: Open elevation tiles
    use: The height of the land, from public data.
call: Free, without an account or an upload. No GPS file at hand? There is a sample track in the studio.
---
## Try it with your finger

<style>
  #demo-poster .stage { display: grid; place-items: center; margin-top: 14px; padding: 20px; border-radius: 5px; background: var(--sunk); }
  #demo-poster .stage svg { width: min(100%, 340px); height: auto; border-radius: 3px; box-shadow: 0 10px 26px rgb(0 0 0 / 0.22); touch-action: none; cursor: crosshair; }
</style>
<div class="demo" id="demo-poster">
  <p class="demo-title">Draw your own route</p>
  <p class="demo-sub">Press on the poster and draw a line, or pick one of these.</p>
  <div class="demo-bar" data-routes></div>
  <div class="stage"></div>
  <div class="demo-bar" data-looks style="margin-bottom: 0"></div>
  <p class="demo-note">A flat drawing of the idea, with made-up example routes. Your own line is measured as if the poster were 10 km wide. Route lines © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>
</div>

The real one uses the real terrain, of course. It looks up the height of the land around your route, builds the mountains from that, and puts your line on top.

For this it has to ask a map server for a few tiles, so that server can guess the region. Your file, with the times and your front door, stays on your device.

## How high did you climb?

The number on a poster stays there for years, so it should be right. For the climb you just add up every metre that goes up. Sounds easy, but a GPS is never sure about the height, and it is a bit wrong at every point:

<div class="demo" id="demo-climb">
  <p class="demo-title">One route, three answers</p>
  <div class="demo-bar" data-routes></div>
  <div class="demo-controls"><label><span>GPS noise: <b data-noise></b></span><input type="range" min="0" max="6" step="0.5" value="3"></label></div>
  <div class="demo-stats" aria-live="polite">
    <div><span>Add up every step up</span><strong data-naive></strong></div>
    <div><span>The rule of GPXTopo</span><strong data-ours></strong></div>
    <div><span>The route without noise</span><strong data-real></strong></div>
  </div>
  <div class="demo-chart"></div>
  <p class="demo-note">Example routes with simulated noise, and on average a point every 35 to 59 metres.</p>
</div>

Central Park has some small hills, but it's not the Alps. All the small mistakes go up and down, and only the ups are counted. So GPXTopo first takes the average of a few points, and then ignores each climb that is smaller than 3 metres.

That's also why your watch, your phone and Strava never agree. Each of them has its own idea of what counts as a hill.

## Where it stops

It's not a map for navigation, and it doesn't connect to Strava or Garmin. You export the file there and drop it here.
