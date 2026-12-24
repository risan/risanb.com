---
title: AiUsage
tagline: A small Windows tray app that shows how much Claude and Codex you have left.
intro: You are in the middle of something good, and then the limit hits. I use a few AI coding tools every day, and each one hides its limits in another place. AiUsage puts them in one window next to the clock, together with what all those tokens would have cost.
date: 2026-12-16
group: Tools
url: https://aiusage.risanb.com/
repo: https://github.com/risan/ai-usage
cover: ./cover.webp
coverAlt: The homepage, with sample data
features:
  - name: What is left
    text: Claude, Codex and Antigravity, with the time until each limit resets.
    shot: ./dashboard.webp
    alt: The dashboard, with sample data
  - name: Where it went
    text: Tokens and API prices for each model, for today, 7 days or 30 days.
    shot: ./models.webp
    alt: 30 days by model. One of them has no known price, so it has a dash
  - name: Balances
    text: The money left on DeepSeek and OpenRouter.
  - name: Always visible
    text: Hover over the tray icon, or pin a small version on top.
  - name: One file
    text: 576 KB, without an installer.
before:
  when: Junior high
  text: My first programs were made with Borland Delphi 6, one small .exe that just opens. I still think that a Windows tool should feel like that.
  url: /about/
  link: The whole story
stack:
  - name: C and Win32
    use: The tray icon and the window.
  - name: C# and .NET Framework
    use: Reads the limits and the logs. Windows 11 already has the runtime.
  - name: Zig
    use: Only as the compiler for the C part.
  - name: Python
    use: A small reader for the logs inside WSL.
call: Free and open source, one file of 576 KB for Windows.
---
## Two programs in one file

A tray app is open all day and does nothing for most of it. So the part that you see is written in C, and a test fails when it needs more than 20 MB.

But JSON, HTTPS and SQLite are no fun in C. So every 10 minutes it wakes up a second program, written in C#. That one collects everything, writes a small text file and exits, and Windows gets all of its memory back.

The tools it asks sometimes open a console window for a moment, and something would flash on your screen all day. It turns out that Windows can have a second desktop that is never shown. The worker lives there.

## How hard can counting be?

The coding tools write a log of every session to your disk, with the tokens in it. So you just add them up, right?

<div class="demo" id="demo-log">
  <p class="demo-title">Tokens used, according to the log</p>
  <div class="demo-bar"><button type="button" data-tool="Claude Code">Claude Code</button><button type="button" data-tool="Codex CLI">Codex CLI</button></div>
  <ul class="demo-list"></ul>
  <div class="demo-bar"><button type="button" data-next>Read the next line</button><span data-result aria-live="polite"></span></div>
  <div class="demo-chart"></div>
  <p class="demo-note">Made-up numbers in short lines, but the logs repeat themselves in this way and the rules are the ones in AiUsage. The Codex lines are the older kind, without an ID.</p>
</div>

Claude Code writes one answer as several lines, and they all carry the usage of the same answer. Codex writes the total again and again. Add everything up and you get a very impressive number that is wrong.

## No price is better than a wrong price

New models come out all the time. When AiUsage doesn't know the price of one, it shows a dash and writes "partial" next to the total. It would be easy to guess from a similar model, but then you'd never know which number was a guess.

Your prompts are in the same logs. AiUsage reads past them and keeps only model names, times, counts and hashes.

## What it doesn't do

It's only for Windows, the costs are not your bill, and the history only knows the sessions on this PC.
