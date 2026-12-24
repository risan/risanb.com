---
title: Film Lab
tagline: Turns phone photos into film photos, with the numbers the film makers published.
intro: There are many apps with a filter called something like Portra. Most of them move the colours around until it looks nice. Film Lab simulates what happens to the light instead, from the film to the scanner. It runs in your browser, and the photo never leaves your device.
featured: 3
date: 2026-12-23
group: Web apps
url: https://filmlab.risanb.com/
repo: https://github.com/risan/filmlab
cover: ./cover.webp
coverAlt: One phone photo on Portra 400, Velvia 50 and Tri-X 400
features:
  - name: Pick a film
    text: 53 of them, from Portra 400 to Tri-X and Velvia 50.
    shot: ./compare.webp
    alt: The original on the left, Kodak Portra 400 on the right
  - name: Open the darkroom
    text: Every step has its own sliders, for people who like that.
    shot: ./darkroom.webp
    alt: The darkroom, where every step can be changed
  - name: Scan or print
    text: A lab scanner, or one of 9 photo papers.
  - name: Opens your camera
    text: JPEG and HEIC, and also RAW files.
  - name: The whole roll
    text: Give many photos the same look at once.
before:
  when: My thesis
  text: I built a web app that calculates the budget of a radio link. Power goes in, and every part on the way takes some of it or adds some. Light on its way through a film is the same kind of sum, only with more colours.
  url: /about/
  link: More about that time
stack:
  - name: TypeScript
    use: The film model, as plain math that also runs in the tests.
  - name: WebGL 2
    use: Applies the film to every pixel on the graphics card.
  - name: WebAssembly
    use: Opens RAW and HEIC files.
  - name: Vue
    use: The interface around it.
call: Free, without an account or an upload. Bring a photo that you already like.
---
## Undo the phone first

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

A phone photo is already finished. The phone added contrast and made the sky look good, because that's what people want. Put a film look on top of that, and you get two looks at once.

So the first step is to undo what the phone did. After that the light goes through the film like the real thing: three layers that each see other colours, some grain, and then a scanner.

## Too much light

This is where a simulation and a filter part ways. These strips are 25 patches, each half a stop brighter than the one before. Give them too much light:

<div class="demo" id="demo-light">
  <p class="demo-title">What is left of the bright parts</p>
  <div class="demo-controls"><label><span>Exposure: <b data-extra>correct</b></span><input type="range" min="0" max="4" step="1" value="0"></label></div>
  <div class="demo-chart"></div>
  <details><summary>Show the numbers as a table</summary><table><thead><tr><th>Stops from gray</th><th>Portra 400</th><th>Velvia 50</th><th>Digital</th></tr></thead><tbody></tbody></table></details>
  <p class="demo-note">The film values come from Film Lab's own engine, scanned for Portra. "Digital" is a simple sensor that clips at pure white, with the photo darkened afterwards. Film data: <a href="https://filmlab.risanb.com/film-data-license.txt">CC BY-SA 4.0</a>.</p>
</div>

Portra hardly cares, and the clouds are still there. Velvia goes white. And a digital sensor just stops counting at some point. There is no special rule for this in the code, it comes out of the curves that the film makers published.

## Red lamps

Normal film has a dark layer on the back that swallows the light that went through. CineStill 800T doesn't have it, so light bounces off the back and glows red around every lamp:

![Kodak Portra 400 on the left, CineStill 800T on the right](halation.webp)

## What is not exact

Nobody publishes the curve of your phone, so that one is a guess, and so are a few grain sizes. The [README](https://github.com/risan/filmlab#what-is-measured-and-what-is-estimated) says what is measured and what is not. A lot of it stands on [spektrafilm](https://github.com/andreavolpato/spektrafilm) by Andrea Volpato, and a test fails when the colours drift away from it.

And if the sky in your photo is pure white, no film will make it blue again.
