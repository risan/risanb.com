---
title: Silly Faces
searchTitle: 'Silly Faces: Funny Face Filters Online'
tagline: 52 funny face filters for your camera. Open your mouth and see what happens.
intro: Silly Faces is a mirror for children, and for adults who pretend that they only test it for the children. You become a llama, a gorilla or a monster that burps. Most filters wait for the same thing, which is that you open your mouth. It runs in the browser, and the camera picture never leaves your device.
date: 2026-09-05
group: Web apps
url: https://sillyfaces.risanb.com/
cover: ./cover.webp
coverAlt: The same girl as a llama, a gorilla, an elephant, a monster and a chicken. They all open their mouth
features:
  - name: Open your mouth
    text: This one burps. Others spit slime, eggs, bananas or fire.
    shot: ./burp.webp
    alt: The Burp Monster with its mouth open, in a big green cloud
  - name: Play with your face
    text: Four short games. In this one, whoever laughs gets a pie.
    shot: ./laugh.webp
    alt: Two children play Don't Laugh, and a cream pie flies towards the one who laughs
  - name: Pick one of 52
    text: Animals, hats, funny mirrors, and a potato that talks.
    shot: ./filters.webp
    alt: The list of all filters, sorted into groups
  - name: Dance
    text: A cow, a T-Rex and a banana copy your arms and legs.
  - name: Bring a friend
    text: Two faces work at once, and you can swap them.
  - name: Keep it
    text: Save a photo, or a video with sound.
stack:
  - name: TypeScript
    use: The app, the games and most of the drawings.
  - name: Three.js
    use: Draws the 3D heads on top of the camera picture.
  - name: Python
    use: Calculates many of the sounds. Yes, also the farts.
call: Free, without an account or an app. You need a camera and no shame.
---
## One chicken, four months

There was a chicken in the very first version, and there is one in the newest. I started the old versions again and put the same girl in front of them. She doesn't exist, so she can't complain.

<style>
  #demo-chicken .frame { position: relative; aspect-ratio: 4 / 3; margin-top: 14px; overflow: hidden; border-radius: 4px; background: #ffcf9f; }
  #demo-chicken .frame img { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; object-fit: cover; }
  #demo-chicken .frame img[data-hidden] { visibility: hidden; }
  #demo-pig .play { display: grid; grid-template-columns: 1fr 2.2fr; gap: 12px; align-items: stretch; margin-top: 14px; }
  #demo-pig .side { display: grid; grid-template-rows: auto 1fr; gap: 10px; }
  #demo-pig .face { position: relative; aspect-ratio: 1; overflow: hidden; border-radius: 4px; }
  #demo-pig .face img, #demo-pig .face canvas { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; }
  #demo-pig .field { position: relative; min-height: 250px; overflow: hidden; border-radius: 4px; background: linear-gradient(#b5ecff, #58b8f0); cursor: pointer; }
  #demo-pig .field canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  #demo-pig .field p { position: absolute; inset: auto 12px 12px; padding: 8px 12px; border-radius: 4px; background: rgb(0 0 0 / 0.65); color: #fff; text-align: center; }
  #demo-pig [data-mouth] { min-height: 52px; border-color: var(--ink); background: var(--ink); color: var(--paper); font-size: 15px; }
  #demo-pig .play { user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; touch-action: manipulation; }
  @media (max-width: 560px) {
    #demo-chicken [data-about] { min-height: 6em; }
    #demo-pig .play { grid-template-columns: 110px 1fr; }
    #demo-pig .field { grid-column: 1 / -1; grid-row: 1; min-height: 270px; }
    #demo-pig .side { display: contents; }
  }
</style>
<div class="demo" id="demo-chicken">
  <p class="demo-title">Travel through the versions</p>
  <div class="demo-bar" data-stops></div>
  <div class="frame"><img data-closed width="800" height="600" alt=""><img data-open data-hidden width="800" height="600" alt=""></div>
  <div class="demo-bar"><button type="button" data-mouth aria-pressed="false">Open the mouth</button></div>
  <div aria-live="polite">
    <p data-about></p>
    <div class="demo-stats"><div><span>Filters</span><strong data-filters></strong></div><div><span>Lines of code</span><strong data-lines></strong></div></div>
  </div>
  <p class="demo-note">Real pictures from the old versions. The code is counted without tests.</p>
</div>

The first evening went fast, and the 3D version took one more day. Then nothing happened for 16 weeks. When I came back, I didn't repair it. Almost 13,000 lines were deleted, and about half as many came back.

The big difference is not 3D. The old masks were stickers in front of a face. The new heads look where you look, blink when you blink, and take their light from your room.

Almost all of them are drawn by code. Only two started as 3D models from other people: the gorilla, by the [Visible Ape Project](https://sketchfab.com/VISIBLEAPEPROJECT), and the horse, by [Max.Edberg](https://sketchfab.com/3d-models/edelblutshaflinger-67b2639dfdd345a184817670f932dc47), both [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Your mouth is the button

A small child can't read a menu, but can open a mouth. So that's the button. The camera picture goes through a face tracker from Google, [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker), which finds 478 points on your face. When the lips move apart, the pig farts. That's the whole control of this game:

<div class="demo" id="demo-pig">
  <p class="demo-title">Keep the pig in the air</p>
  <div class="play">
    <div class="side">
      <div class="face" aria-hidden="true"><img data-closed width="480" height="480" alt=""><img data-open width="480" height="480" alt=""><canvas></canvas></div>
      <button type="button" data-mouth>Open mouth</button>
    </div>
    <div class="field"><canvas role="img" aria-label="A pig flies between trees and spiders and eats apples"></canvas><p data-hint role="status">Press to fart. Press again and again to fly.</p></div>
  </div>
  <div class="demo-bar"><label><input type="checkbox" data-sound> With sound (you have been warned)</label><span>Apples: <b data-score>0</b></span></div>
  <p class="demo-note">A flat copy of Fart Pig for your finger or the space bar, with the same rules for flying. There is no camera on this page. A round is 20 seconds here. In the app, you have to use your real mouth.</p>
</div>

In the app, a round takes 30 seconds and always ends with at least one star. Nobody loses, because the alternative is a crying child on your sofa.

## The pie for somebody else

Before each change goes live, an AI from another company reads it. In "Don't Laugh!" it found a good one: when a child left the picture and another one took the place at the right moment, the pie that was already in the air hit the wrong face. Very funny, but not fair. It's fixed.

## Where it stops

Turn your head too far to the side, and it loses you. A hand in front of your face ends up behind the mask. And the 3D chicken from September is gone forever, which is better for everybody.
