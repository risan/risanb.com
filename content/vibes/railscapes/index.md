---
title: Railscapes
tagline: A small piece of Switzerland with a red train, four seasons and no 3D model files.
intro: At Brusio, the Bernina Express has a problem. The valley goes down too fast for a train, and there is no space for a long slope. So the railway makes a full circle on a stone bridge and passes under itself. It's a beautiful solution, so here is a small one for the browser.
date: 2026-10-10
group: Web apps
url: https://railscapes.risanb.com/
cover: ./cover.webp
coverAlt: The red train goes around the Brusio spiral viaduct while the seasons change
features:
  - name: Four seasons
    text: Pick one, and the year runs forward until it's there.
    shot: ./winter.webp
    alt: The viaduct in winter, with snow on the roofs
  - name: Go closer
    text: Turn, tilt and zoom, down to the arches.
    shot: ./close.webp
    alt: The train on the arches, from close by
  - name: A real train
    text: Two locomotives and six panorama coaches, in the right colours and lengths.
  - name: Wind
    text: The grass and the leaves move a little.
  - name: Also for slow computers
    text: It measures itself, and draws less when it can't keep up.
stack:
  - name: Three.js
    use: Draws the scene.
  - name: TypeScript
    use: Builds every stone, tree and roof when the page opens.
  - name: Vite
    use: Puts it all in a few small files.
  - name: Cloudflare Workers
    use: Hosts them.
call: Free. Choose winter, zoom in on the bridge, and wait for the train.
---
## Why does the track make a circle?

A train can't climb like a car. Steel wheels on steel rails start to slip, so the line needs to be long and gentle. When the valley is too short for that, you can wind the track up like a spring. Drive the train down and look at the height:

<div class="demo" id="demo-spiral">
  <p class="demo-title">Drive the train down</p>
  <div class="demo-chart" data-plan></div>
  <div class="demo-controls"><label><span>Position of the train</span><input type="range" min="0" max="660" value="90"></label></div>
  <div class="demo-stats">
    <div><span>Height above the lower track</span><strong data-height></strong></div>
    <div><span>On the rails so far</span><strong data-distance></strong></div>
    <div><span>Turned to the right</span><strong data-turn></strong></div>
  </div>
  <p data-where aria-live="polite" style="font-weight: 600"></p>
  <p class="demo-note">The real track of the model, from above. The rails go down by 3.5 cm on every metre.</p>
</div>

The real viaduct is from 1908, and people still travel there only to see the train bite its own tail.

## Everything is typed

Normally you make a scene like this in a 3D program and load the models. Here nothing is a model. The bridge is a function that knows about arches and stones, a tree is a function that knows how branches split, and the village is a list of houses. The only picture that is loaded is one of grass, from [Poly Haven](https://polyhaven.com/).

That sounds like a strange way to work, and by hand it would be. But an agent doesn't mind typing 15,000 lines about stones and leaves. My part is to look at the photos of the real place and say what is wrong.

It also makes the seasons possible. The year is one number between 0 and 1. The grass, the leaves, the snow and the light all read that number, so nothing has to be loaded when spring comes.

## Where it stops

There is only one railway so far, and there is no sound. The page says "routes", so I hope that a second one comes.
