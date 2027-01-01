---
title: Carousel Lab
searchTitle: 'Carousel Lab: Seamless Instagram Carousels'
tagline: Turns your photos into a carousel where the picture goes on when you swipe.
intro: You know those posts where a photo starts on one slide and ends on the next? Making one by hand means a very wide canvas and a lot of counting. Carousel Lab does it from your photos, in your browser, and they never leave your device.
date: 2026-12-26
group: Apps
url: https://carousellab.risanb.com/
repo: https://github.com/risan/carousellab
cover: ./cover.webp
coverAlt: A carousel of travel photos on the homepage, where pictures run over the edge of a slide
features:
  - name: Pick a design
    text: 22 of them lay out any number of photos by themselves.
    shot: ./editor.webp
    alt: The editor with sample photos, and a cover where an orange tree starts on the next slide
  - name: Cover your profile
    text: One picture over 3, 6 or 9 posts, numbered in the order of posting.
    shot: ./grid.webp
    alt: A collage for nine posts, with lines where it will be cut
  - name: Make it look like film
    text: The film looks come from Film Lab.
  - name: Change everything
    text: Move photos, add words, tape and drawings, or start from empty slides.
  - name: Save up to 20 slides
    text: As JPEG or PNG, in 4:5, 3:4, 1:1 and 9:16.
stack:
  - name: TypeScript
    use: The designs, the planner and the drawing, without any framework.
  - name: Vue
    use: The editor around it.
  - name: Astro
    use: The pages. There is no server behind them.
call: Free, without an account or an upload. Five to fifteen photos work best.
---
## There are no slides

The trick is that the slides don't exist until you save. The whole carousel is one long drawing, and a slide is a window on it, 1080 pixels wide. A photo that lies on the edge ends up in both windows, so the two halves always fit.

## Which layout hurts the least?

A tall photo in a wide frame loses its head and its feet. So a design doesn't say "photo one goes here". It offers many layouts, and a planner tries them on your photos. Change the shapes of these three:

<div class="demo" id="demo-layout">
  <p class="demo-title">Three photos on two slides</p>
  <div class="demo-bar" data-photos></div>
  <div class="layouts"></div>
  <p aria-live="polite" data-result style="margin-top: 12px"></p>
  <p class="demo-note">The same rule with four layouts of my own: count what the frames cut off, and take the least. The real planner also avoids using a layout twice in a row, and rolls a small dice so that Shuffle has something to do.</p>
</div>

When something has to go, the editor first looks for the part of the photo that matters, and keeps that.

## Post it backwards

Carousel Lab also cuts one picture into tiles for the grid of your profile. Instagram puts the newest post first, so you have to start with the last tile. Try both ways:

<div class="demo" id="demo-grid">
  <p class="demo-title">Six posts, one picture</p>
  <div class="demo-bar"><button type="button" data-start="5">Start bottom right</button><button type="button" data-start="0">Start top left</button></div>
  <div class="profile" aria-hidden="true"></div>
  <div class="demo-bar" style="margin-top: 12px"><button type="button" data-next>Post the next tile</button><button type="button" data-lunch>Post your lunch</button></div>
  <p aria-live="polite" data-result></p>
  <p class="demo-note">Photo: <a href="https://unsplash.com/photos/1-C334jLxG0">Stefan Kunze on Unsplash</a>.</p>
</div>

And then there's the part that no app can fix. Your next normal post moves everything by one, and the picture falls apart until you have posted three.

## What it can't do

It can't post for you. You save the files and upload them yourself, in the right order. And your projects live in this one browser, so clear its data and they are gone.

<style>
  #demo-layout .layouts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 14px; margin-top: 14px; }
  #demo-layout .layouts div { padding: 8px; border: 2px solid transparent; border-radius: 6px; }
  #demo-layout .layouts .best { border-color: var(--two); }
  #demo-layout .layouts svg { display: block; width: 100%; height: auto; }
  #demo-layout .layouts p { margin: 6px 0 0; font-size: 13px; }
  #demo-grid .profile { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; max-width: 330px; margin-top: 14px; }
  #demo-grid .profile i { display: grid; place-items: center; aspect-ratio: 3 / 4; background: var(--sunk) 0 0 / 300% 200%; font-size: 30px; font-style: normal; }
</style>
