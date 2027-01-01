---
title: Railscapes
searchTitle: 'Railscapes: Five Railway Bridges in 3D'
tagline: Five famous railway bridges in your browser, with the real land around them and a train to ride on.
intro: Some railway bridges are so beautiful that people travel there only to wait for the next train. Railscapes has five of them, in Switzerland, Indonesia, Japan and Norway. Turn around them, sit in the cab, or wait for the real train.
date: 2026-10-10
group: Apps
url: https://railscapes.risanb.com/
cover: ./cover.webp
coverAlt: Trains on the bridges of Brusio, Landwasser, Cikubang, Tadami and Kleiva, one after the other. Map data © OpenStreetMap contributors, swisstopo, GSI and Kartverket
features:
  - name: Ride along
    text: Sit in the cab or at a window, and look around.
    shot: ./cab.webp
    alt: The view from the cab of a train on the Bergen Line in Norway
  - name: Snow in Japan
    text: Four seasons, four times of day, and mist, rain or snow.
    shot: ./winter.webp
    alt: The First Tadami River Bridge in winter, while it snows
  - name: Stand where the photographer stood
    text: Known photographs, next to the same view in the scene.
    shot: ./photo.webp
    alt: The Cikubang Bridge from the place of a known photograph, with the photograph beside it
  - name: Turn the sound on
    text: The train, and the place around it.
  - name: The real timetable
    text: Choose "Now", and a train comes when the real one does.
stack:
  - name: Three.js
    use: Draws the scenes.
  - name: TypeScript
    use: The land, the grass, the seasons, the sound and the trains that move.
  - name: Python
    use: Scripts that build the models in Blender.
call: Free. Start at the Landwasser Viaduct, and ride into the tunnel.
---
## When is the next train?

Normally a train comes every few minutes, because nobody wants to look at an empty bridge. But each scene also has a button called "Now". It gives you the light of this hour over there, and a train only when the real one passes. This is the same board for all five:

<div class="demo" id="demo-trains">
  <p class="demo-title">The next train on each bridge</p>
  <ul class="demo-list"></ul>
  <div class="demo-controls"><label><span>Look ahead: <b data-ahead>now</b></span><input type="range" min="0" max="24" step="1" value="0"></label></div>
  <p class="demo-note">From the public timetables, read in December 2026, with only the trains that run every day. A real train can be late. This board can't know that.</p>
</div>

Cikubang is the one from home. Trains have crossed it since 1906, and today they go from Jakarta to Bandung.

## Why does the track make a circle?

Brusio was the first one that I made. A train can't climb like a car, because steel wheels on steel rails start to slip. When the valley goes down too fast for a gentle line, you can wind the track up like a spring. Drive the train down and look at the height:

<div class="demo" id="demo-spiral">
  <p class="demo-title">Drive the train down</p>
  <div class="demo-chart" data-plan></div>
  <div class="demo-controls"><label><span>Position of the train</span><input type="range" min="0" max="660" value="90"></label></div>
  <div class="demo-stats">
    <div><span>Compared to the lower track</span><strong data-height></strong></div>
    <div><span>On the rails so far</span><strong data-distance></strong></div>
    <div><span>Turned to the right</span><strong data-turn></strong></div>
  </div>
  <p data-where aria-live="polite" style="font-weight: 600"></p>
  <p class="demo-note">The real track of the model, from above. The rails go down by 3.5 cm on every metre.</p>
</div>

## First nothing was a model

The first version had no 3D models at all. Every stone, tree and roof was typed as code, and I was happy with that trick. But next to a photo of the real place it still looked like a toy.

Now the trains, the bridges and the trees are models. Nobody draws them by hand though. Scripts build them in Blender, and when a wheel is wrong, an agent fixes the script and runs it again. The land follows real heights and the real map, up to the mountains on the horizon. My part is to look at many photos and say what is wrong.

The heights and woods come from © [swisstopo](https://www.swisstopo.admin.ch/), © [Kartverket](https://www.kartverket.no/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), the [GSI](https://maps.gsi.go.jp/development/ichiran.html) of Japan, [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with data of the U.S. Geological Survey, and EU-DEM, produced using Copernicus data and information funded by the European Union. The rest of the map is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

The seasons are still a trick. The year is one number between 0 and 1, and the grass, the leaves, the snow and the light all read it.

## Where it stops

Each scene is one bridge and a short piece of line. When you ride past the end of it, you come back on the next train. And it wants a good graphics card: on a slow computer it notices that, and draws less.
