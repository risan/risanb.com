---
title: Feather Player
searchTitle: 'Feather Player: Light Video Player for Windows'
tagline: A video and music player for Windows that plays a song in about 8 MB of memory.
caption: A video and music player for Windows, for people who miss the small ones. A song plays in about 8 MB of memory. To get there, I had to stop asking the graphics driver for help.
intro: I wanted a successor to Media Player Classic that opens at once, plays nearly anything and stays light. Feather Player is one file of about 18 MB with all its decoders inside. A song takes about 8 MB of memory, and a Full HD film about 46 MB.
featured: 6
date: 2026-12-26
group: Tools
url: https://feather.risanb.com/
repo: https://github.com/risan/feather-player
cover: ./cover.webp
coverAlt: The homepage, with a drawing of the player
features:
  - name: Films with subtitles
    text: Text subtitles, and the picture ones of Blu-rays and DVDs.
    shot: ./film.webp
    alt: The program with a made-up film of a feather over a lake, and a subtitle
  - name: Music with its cover
    text: It shows the tags, and the media keys work from any program.
    shot: ./music.webp
    alt: A made-up song with its cover. A drawing from the website of Feather Player
  - name: The folder is the playlist
    text: The files next to yours are the list, so there is nothing to build.
    shot: ./folder.webp
    alt: The files of a folder beside a made-up song. A drawing from the website of Feather Player
  - name: Slower or faster
    text: From half to 2 times, and voices keep their own pitch.
  - name: Picks up again
    text: It remembers where you stopped in a long film.
stack:
  - name: Rust
    use: The player itself, its window, subtitles and updates.
  - name: C
    use: A thin layer over FFmpeg, which does the decoding.
call: Free and open source, one file for Windows. It isn't code signed, so Windows shows a warning the first time.
---
## One picture is already big

A video file is small because most of it only says what changed since the last picture. To show it, you need the whole picture again:

<div class="demo" id="demo-picture">
  <p class="demo-title">How big is one picture?</p>
  <div class="demo-bar" role="group" aria-label="Size of the film"><button type="button" data-width="1920" data-height="1080">Full HD</button><button type="button" data-width="3840" data-height="2160">4K</button></div>
  <div class="demo-bar" role="group" aria-label="How a dot is stored"><button type="button" data-bytes="1.5">On the card</button><button type="button" data-bytes="3">On the card, HDR</button><button type="button" data-bytes="4">4 bytes per dot</button></div>
  <div class="demo-chart"></div>
  <p aria-live="polite" data-result></p>
  <p class="demo-note">Worked out from the size of the picture. The player holds 6 pictures for itself, and the decoder needs some more.</p>
</div>

So Feather keeps only 6 for itself: the ones that wait, the one on the screen and one on its way. They live on the graphics card. Most of the memory of the PC that a film takes belongs to the graphics driver.

## Why a song needs 8 MB

My first numbers for music were silly. An MP3 took 18.6 MB. The graphics driver takes 10 MB as soon as you ask it for a device, even when all you draw is a cover and a progress bar.

So for music, Feather doesn't ask. Windows can also draw with the processor, and for a window that hardly moves that costs under 1% of one core.

<div class="demo" id="demo-driver">
  <p class="demo-title">What the graphics driver costs</p>
  <div class="demo-bar"><button type="button" value="0">Empty window</button><button type="button" value="1">An MP3</button><button type="button" value="2">A song after a film</button></div>
  <div class="demo-chart"></div>
  <p aria-live="polite" data-result></p>
  <p class="demo-note">Private memory, measured before and after the change on one PC with a GeForce RTX 5070 Ti, on 26 December 2026.</p>
</div>

The name of the file decides who draws. A song that calls itself `.mp4` gets the card, until Feather opens it and sees that there is no picture.

## The jump that cost 65 MB

To jump into a film, the player starts at an earlier full picture and decodes up to your place. Mine did that faster than the card could follow. The driver kept a buffer for each picture still waiting, 65 MB in total, for 6 seconds.

The fix looks silly. On the way there, Feather copies a tiny corner of each picture and reads it, so it has to wait for the card. A jump in Full HD now peaks at about 50 MB instead of 114.

## What it can't do

It doesn't play live streams or the menus of a DVD or Blu-ray, and fancy ASS subtitles lose their styles. It runs only on Windows.
