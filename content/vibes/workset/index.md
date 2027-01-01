---
title: Workset
searchTitle: 'Workset: Home Workout Planner'
tagline: Plan today's workout with the things you have at home.
intro: Most workout sites start with a program. Workset starts with your stuff. You tell it what you have, a pair of dumbbells or just a chair, and it shows what you can do with that. Then you put a few exercises together and go.
date: 2026-10-18
group: Open data
url: https://workset.datatins.com/
cover: ./cover.webp
coverAlt: 183 exercises that need no equipment, and more with each thing that you own
features:
  - name: Your gear, your list
    text: Everything that needs something else disappears.
    shot: ./planner.webp
    alt: Pick your gear on the left, exercises in the middle, today's set on the right
  - name: A picture that moves
    text: All 1,313 exercises, with the working muscles in red.
    shot: ./exercise.webp
    alt: The page of one exercise, with its loop, steps and muscles
  - name: A body map
    text: It colors what your set works, so you see what you forgot.
  - name: Quick starts
    text: Leg day, push day, or a full body workout without equipment.
  - name: Share or print
    text: Send the set as a link, or put it on paper.
stack:
  - name: Astro
    use: A page for every exercise and every muscle.
  - name: Vue
    use: The planner.
call: Free, without an account. The floor and one chair are enough to start.
---
## What do you really need?

The exercises come from an [open dataset](https://github.com/hasaneyldrm/exercises-dataset) by Hasan Emir Yıldırım, and each one has a label for its equipment. That sounds perfect for a filter, until you use it at home. A pull-up is labeled "body weight", and it still needs a bar. A bench press is labeled "dumbbell", and nobody tells you about the bench.

So each exercise in Workset has a list of everything it needs, and it only shows up when you have all of it. Try it with your own things:

<div class="demo" id="demo-gear">
  <p class="demo-title">What do you have?</p>
  <div class="demo-bar"></div>
  <p aria-live="polite" style="font-size: 18px"><strong data-total></strong> exercises you can do</p>
  <p class="demo-sub" style="margin-top: 14px" data-heading></p>
  <div data-more style="display: grid; gap: 8px; margin-top: 10px"></div>
  <p class="demo-note">Real numbers from Workset. The site has more gear to choose from, such as cables and machines.</p>
</div>

Look at the bench. With no equipment it adds 6 exercises. With dumbbells, it adds 108. Things are worth more together.

## 1,313 pictures

The text of the dataset is open, but its pictures aren't. So every exercise has its own illustration, made with AI. Making a picture of a squat is easy. Making 1,313 of them that look like one family, and don't teach you a wrong movement, isn't.

It works like a small factory. One model writes the brief, one draws, and two reviews look for a knee in the wrong place or a third arm. 690 of the 1,313 exercises were rejected at least once.

At first each one had two pictures, start and end. For a biceps curl that's all you need. For a burpee it's a joke:

<div class="demo" id="demo-frames">
  <p class="demo-title">Would you know how to do a burpee?</p>
  <div class="demo-bar"><button type="button" value="2">Start and end</button><button type="button" value="6">All 6 poses</button></div>
  <div class="demo-split" style="align-items: center">
    <div data-stage role="img" style="position: relative; aspect-ratio: 1; overflow: hidden; border-radius: 4px; background: #f4f4f3"></div>
    <div>
      <div class="demo-controls" style="display: grid; margin-top: 0"><label><span data-step></span><input type="range" min="1" max="2" value="1"></label></div>
      <div class="demo-bar"><button type="button" data-play>Play</button></div>
    </div>
  </div>
</div>

Now an exercise can have up to 6 poses.

The shapes of the body map come from [react-body-highlighter](https://github.com/GV79/react-body-highlighter).

## What it doesn't do

It's about today only. There is no history and no plan for the next twelve weeks. And it's not a coach, it can't see you, so if something hurts, stop.
