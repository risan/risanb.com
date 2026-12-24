---
title: Workset
tagline: Plan today's workout with the things you have at home.
intro: Most workout sites start with a program. Workset starts with your stuff. You tell it what you have, a pair of dumbbells or just a chair, and it shows what you can do with that. Then you put a few exercises together for today and go.
date: 2026-10-18
group: Web apps
url: https://workset.risanb.com/
cover: ./planner.webp
coverAlt: Pick your gear on the left, exercises in the middle, today's set on the right
features:
  - name: Only what you can do
    text: Choose your gear and a muscle, and everything that needs something else disappears.
  - name: A picture that moves
    text: All 1,313 exercises have their own illustration, with the working muscles in red.
  - name: Today's set
    text: Put exercises in order, set the sets and reps, and see how long it takes.
  - name: A body map
    text: It colors the muscles that your whole set works, so you see what you forgot.
  - name: Quick starts
    text: Leg day, push day or a full body workout without any equipment, in one tap.
  - name: Share or print
    text: Send the set as a link, or put it on paper.
stack:
  - name: Astro
    use: A static page for every exercise and every muscle.
  - name: Vue
    use: The planner, and the small live parts on the other pages.
  - name: Tailwind CSS
    use: The styles, in the colors of a gym floor and a red 25 kg plate.
  - name: exercises-dataset
    use: The open list with names, muscles and steps, by Hasan Emir Yıldırım.
  - name: react-body-highlighter
    use: The shapes of the body map.
  - name: Cloudflare Workers
    use: Serves the finished files.
---
## Body weight doesn't mean nothing

I didn't write 1,313 exercises myself. The list comes from an open dataset, and each exercise there has one label for its equipment. That sounds perfect for a filter, until you use it at home.

325 exercises are labeled "body weight". But a pull-up is body weight, and it still needs a bar. A dip needs something to dip between. When I sorted them by what you really need, only 183 were left that work with just a floor and a wall. For 62 others you need something from the house, like a chair, a table or a towel.

It goes wrong the other way too. A dumbbell bench press is labeled "dumbbell", and nobody tells you about the bench.

So each exercise in Workset has a list of everything it needs, and it only shows up when you have all of it. Rules based on the name do a part of the work. For 260 exercises the name isn't enough, so they have their own entry. Try it with your own things:

<div class="demo" id="demo-gear">
  <p class="demo-title">What do you have?</p>
  <div class="demo-bar"></div>
  <p aria-live="polite" style="font-size: 18px"><strong data-total></strong> exercises you can do</p>
  <p class="demo-sub" style="margin-top: 14px" data-heading></p>
  <div data-more style="display: grid; gap: 8px; margin-top: 10px"></div>
  <p class="demo-note">Real numbers from Workset. The site has more gear to choose from, such as cables and machines.</p>
</div>

Look at the bench. With no equipment it adds 6 exercises. With dumbbells, it adds 108. That's the reason for the "all of it" rule, things are worth more together.

## 1,313 pictures that I'm allowed to use

The text of the dataset is open, but its pictures aren't. They belong to a company. So every exercise in Workset has its own illustration, made with AI, and the site doesn't use the pictures of the dataset at all.

Making a picture of a squat with AI is easy. Making 1,313 of them that look like one family, and don't teach you a wrong movement, isn't. So it works like a small factory:

1. One model writes a brief, with the poses and what must stay in place.
2. An image model draws the first pose. The other poses are edits of that picture, so the figure and the camera don't jump.
3. Another model compares every picture with the brief. Is the knee where it should be? Are there two arms?
4. A second review compares everything with the written steps.

A picture that fails goes back with a note about what to fix. That happened a lot: 690 of the 1,313 exercises were rejected at least once.

## Two pictures are not enough

At first each exercise had two pictures, start and end, and the page faded between them. For a biceps curl that's all you need. For a burpee it's a joke:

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

With two pictures, a burpee is a person who stands and then jumps. So now an exercise can have up to 6 poses. Most of them, 1,041, are still fine with two. The other 272 have three or more.

The price is more to draw and more to check, because one bad pose ruins the whole loop.

![The page of one exercise, with its loop, steps and muscles](exercise.webp)

## What it doesn't do

It's about today only. There is no account, no history and no plan for the next twelve weeks. Your set stays in the browser until you clear it. And it's not a coach, it can't see you, so if something hurts, stop.
