---
title: Stillroom
tagline: A quiet room by the sea, with a radio that never plays the same song by accident.
intro: Rain and lo-fi are great for working, but they usually come with ads, comments and a chat. Stillroom is one room, one desk, one sleeping cat. The radio on the desk writes its own songs in your browser, and the weather outside is up to you.
featured: 4
date: 2026-10-05
group: Web apps
url: https://stillroom.risanb.com/
cover: ./cover.webp
coverAlt: The desk by the window, from a sunny day to a rainy evening to the night, while the cat sleeps
features:
  - name: Let it rain
    text: Sun, rain or a storm. Or the real weather of your own town.
    shot: ./rain.webp
    alt: Rain in the evening, with the desk lamp on
  - name: Turn around
    text: It's a whole room, with books, a sofa and a record player.
    shot: ./room.webp
    alt: The other side of the room
  - name: Set the music
    text: Seven stations, calm or lively, with or without a voice.
    shot: ./radio.webp
    alt: The settings of the music, next to the desk
  - name: Pet the cat
    text: Click it. You will not regret it.
  - name: A timer
    text: For when you do have to work.
  - name: Send a song
    text: A link holds the whole song, because it is only a word and a few settings.
before:
  when: '2020'
  text: I wrote here that I want to stop over-thinking and just build things, because building should be fun. Nobody asked for a room with a cat. I think that is the point.
  url: /posts/lets-build-stuff-again/
  link: The old post
stack:
  - name: Three.js
    use: Draws the room, the town and the rain on the glass.
  - name: Web Audio
    use: Plays the songs from short recordings of real instruments.
  - name: Astro and Vue
    use: The page and its controls.
  - name: Cloudflare Workers
    use: Hosts the files. There is no server code.
call: Free, without an account or ads. Put on your headphones and stay for one song.
---
## A song is a word

There is no playlist. You give the composer a word, and it writes a song: the chords, the tune, the bass, the drums and even a title. The same word always gives the same song. Press play, then jump between the parts:

<style>
  #demo-song .sections { display: flex; flex-wrap: wrap; gap: 3px; margin-top: 14px; }
  #demo-song .sections button { flex: 1 1 44px; padding: 8px 4px; border-radius: 4px; font-size: 12px; white-space: nowrap; }
  #demo-song .key { display: inline-flex; align-items: center; gap: 6px; margin-right: 14px; }
  #demo-song .key i { width: 14px; height: 8px; border-radius: 2px; }
  #demo-song [data-play] { min-width: 86px; border-color: var(--ink); background: var(--ink); color: var(--paper); }
</style>
<div class="demo" id="demo-song">
  <p class="demo-title">Four words, four songs</p>
  <div class="demo-bar" data-songs></div>
  <div class="demo-bar"><button type="button" data-play>Play</button><span><b data-title></b> <span class="demo-sub" data-about></span></span></div>
  <div class="sections" role="group" aria-label="Parts of the song"></div>
  <div class="demo-chart"></div>
  <p class="demo-sub" style="margin-top: 8px"><span class="key"><i style="background: var(--two)"></i>tune</span><span class="key"><i style="background: var(--one)"></i>chords</span><span class="key"><i style="background: var(--ink)"></i>bass</span></p>
  <p class="demo-sub" style="margin-top: 6px" data-same aria-live="polite"></p>
  <p class="demo-sub" data-problem role="alert"></p>
  <p class="demo-note">Real songs from the composer of Stillroom. The sound here is only three simple beeps and some noise. The room plays them with recorded instruments.</p>
</div>

Random notes don't sound like music, and that was the difficult part. What helps is repetition. The composer writes only two or three short tunes, and when a part comes back, its tune comes back too. Your ear then thinks "I know this one", and suddenly it's a song.

It also has a few manners. A long note must not rub against the chord below it, and nobody plays exactly on time.

## Real instruments, no stream

The room plays the notes with recordings of a real piano, vibraphone, upright bass and more, all from two free collections, [VCSL](https://github.com/sgossner/VCSL) and [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE). They are loaded once, and after that nothing is streamed.

## The view

The window looks at Atrani, a small town on the Italian coast. The town is a painting, but the things in it are alive: the trains go through the tunnel, a sailboat goes around, and somebody plays volleyball on the beach. When a storm comes, the sailboat stays home.

At night the lights go on in the houses, and the lighthouse starts to turn.

## Where it stops

It needs a graphics card that is not too old. Without one you get a still picture, and the radio still works. And it can't sing real words, only "ooh" and "aah".
