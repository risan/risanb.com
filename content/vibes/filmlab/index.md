---
title: Film Lab
tagline: Turns phone photos into film photos, with the numbers the film makers published.
intro: There are many apps with a filter called something like Portra. Most of them only move the colours around until it looks nice. Film Lab simulates what happens to the light instead, from the film to the scanner or the paper. It runs in the browser, and the photo never leaves your device.
date: 2026-12-23
group: Web apps
url: https://filmlab.risanb.com/
repo: https://github.com/risan/filmlab
cover: ./compare.webp
coverAlt: The original on the left, Kodak Portra 400 on the right
features:
  - name: 53 films
    text: Colour negative, slide, black and white, and cinema film. From Portra 400 to Tri-X and Velvia 50.
  - name: Scan or print
    text: A negative can go through a simulated lab scanner, or onto one of 9 photo papers.
  - name: Opens what your camera makes
    text: JPEG, HEIC, WebP, PNG and AVIF, and also RAW files like DNG, CR3, NEF and ARW.
  - name: A darkroom
    text: Every step of the process has its own sliders, for people who like that.
  - name: Many photos at once
    text: Give the whole roll one look, change single photos if you want, and save them together.
  - name: Private
    text: There is no upload. Your photos and edits stay in the browser until you remove them.
stack:
  - name: TypeScript
    use: The film model, as plain math that also runs in the tests.
  - name: WebGL 2
    use: Applies the film to every pixel on the graphics card.
  - name: Web Workers
    use: They calculate the colour tables, so the page doesn't freeze.
  - name: Vue
    use: The interface around it.
  - name: WebAssembly
    use: LibRaw and libheif, to open RAW and HEIC files.
  - name: Cloudflare Workers
    use: Hosts the static files.
---
## Undo the phone first

Here is the same photo, on three different films:

<style>
  #demo-film .frame { position: relative; aspect-ratio: 4 / 3; margin-top: 14px; overflow: hidden; border-radius: 4px; background: var(--sunk); }
  #demo-film .frame img { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; object-fit: cover; }
  #demo-film [data-film] { clip-path: inset(0 0 0 var(--at)); }
  #demo-film .line { position: absolute; top: 0; bottom: 0; left: var(--at); width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 3px rgb(0 0 0 / 0.5); }
  #demo-film .frame span { position: absolute; bottom: 8px; padding: 2px 8px; border-radius: 3px; background: rgb(0 0 0 / 0.65); color: #fff; font-size: 12px; }
</style>
<div class="demo" id="demo-film">
  <p class="demo-title">The same photo on film</p>
  <div class="demo-bar"><button type="button">Portra 400</button><button type="button">Velvia 50</button><button type="button">Tri-X 400</button></div>
  <div class="frame" data-frame style="--at: 50%"><img data-original width="1000" height="750" alt="A desert town, as the phone saved it"><img data-film width="1000" height="750" alt=""><div class="line"></div><span style="left: 8px">Phone</span><span style="right: 8px">Film</span></div>
  <div class="demo-controls"><label><span>Move the line</span><input type="range" min="0" max="100" value="50"></label></div>
  <p class="demo-sub" data-about aria-live="polite"></p>
  <p class="demo-note">Made with Film Lab at its default settings. The photo is <a href="https://commons.wikimedia.org/wiki/File:Another_look_at_Darwin_While_Driving_into_Town.jpg">from Wikimedia Commons</a> (CC0).</p>
</div>

A phone photo is already finished. The phone added contrast and made the sky and the skin look good, because that's what people want. If you put a film look on top of that, you get two looks at once.

Film needs the light of the scene, not a picture of it. So the first step is to undo the contrast curve of the phone. After that the light goes through the film like the real thing: three layers that each see other colours, dyes that hold each other back, grain, and then a scanner.

Nobody publishes the curve of their phone, and it can be different for every photo. So I use a typical one. RAW files don't have this problem, they still hold the light.

## Too much light

This is where a simulation and a filter part ways. In a filter "brighter" is just brighter. Film is not like that, and each kind of film reacts in its own way. These strips are 25 patches, each half a stop brighter than the one before. Give them too much light:

<div class="demo" id="demo-light">
  <p class="demo-title">What is left of the bright parts</p>
  <div class="demo-controls"><label><span>Exposure: <b data-extra>correct</b></span><input type="range" min="0" max="4" step="1" value="0"></label></div>
  <div class="demo-chart"></div>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Stops from gray</th><th>Portra 400</th><th>Velvia 50</th><th>Digital</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">The film values come from Film Lab's own engine, scanned for Portra. "Digital" is a simple sensor that clips at pure white, with the photo darkened afterwards. Film data: <a href="https://filmlab.risanb.com/film-data-license.txt">CC BY-SA 4.0</a>.</p>
</div>

Portra hardly cares. With 16 times too much light the negative gets very dark, but the lab scanner evens that out and the clouds are still there. Velvia is a slide: what you shot is what you see, so it goes white. And the sensor just stops counting at some point. You can darken the photo later, but one flat gray stays one flat gray.

There is no special rule for this in the code. It comes out of the published curves, and out of how each film is looked at in the end.

## 81 colours of light, 36,000 times

Dyes don't work in red, green and blue. To know what a scanner sees through a negative, the model goes from 380 to 780 nanometres in steps of 5, so 81 times for a single colour. For every pixel of a 12 megapixel photo that would be about a billion steps, each time you touch a slider.

But neighbouring colours give nearly the same result. So a worker calculates only 33 × 33 × 33 of them, about 36,000, and puts them in a small cube. The graphics card looks up the nearest ones for each pixel and mixes them. While you drag a slider the cube is even smaller, 17 on each side, and the exact one follows when you let go.

What happens between the pixels, like blur, glow and grain, can't be in a table. That part runs on the graphics card for the whole photo.

## Red lamps

Normal film has a dark layer on the back that swallows the light that went through. CineStill 800T doesn't have it. Light goes through the film, bounces off the back and comes back next to where it started, mostly in the red layer. That's the red glow around lamps this film is known for:

![Kodak Portra 400 on the left, CineStill 800T on the right](halation.webp)

It's also the film where I had the least data. Nobody publishes numbers for CineStill, so it's a Kodak cinema film without that back layer and with more contrast. The size of the glow was measured in photos, but its strength is set by eye.

## What is not exact

A lot of this stands on [spektrafilm](https://github.com/andreavolpato/spektrafilm) by Andrea Volpato, and a test fails when the colours of Film Lab drift away from it. But there are guesses too: the curve of your phone, a few grain sizes, and how strongly the dyes hold each other back. The [README](https://github.com/risan/filmlab#what-is-measured-and-what-is-estimated) has a table that says what is measured and what is not.

It also can't bring back what the phone has thrown away. If the sky is pure white in the photo, no film will make it blue again.

![The darkroom, where every step can be changed](darkroom.webp)
