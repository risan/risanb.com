---
title: AiUsage
tagline: A small Windows tray app that shows how much Claude and Codex you have left.
intro: I use a few AI coding tools every day, and each one has its own limits, reset times and place to look them up. AiUsage puts them in one window next to the clock. It also shows where the tokens went, and what they would have cost at API prices.
date: 2026-12-16
group: Tools
url: https://aiusage.risanb.com/
repo: https://github.com/risan/ai-usage
cover: ./cover.webp
coverAlt: The homepage, with sample data
features:
  - name: Limits in one place
    text: Claude, Codex and Google Antigravity, with the time until each limit resets.
  - name: Balances
    text: The money left on DeepSeek and OpenRouter.
  - name: Token history
    text: Today, 7 days or 30 days, split by provider or by model.
  - name: Cost at API prices
    text: An estimate of what the same tokens would cost without a subscription.
  - name: Always visible
    text: Hover over the tray icon, or pin a small version on top of your other windows.
  - name: One file
    text: 576 KB, without an installer. It can update itself after you say yes.
stack:
  - name: C and Win32
    use: The tray icon and the window, drawn with plain GDI.
  - name: C# and .NET Framework
    use: Reads the limits and logs. Windows 11 already has the runtime.
  - name: Zig
    use: Only as the compiler for the C part.
  - name: Python
    use: A small reader for the logs inside WSL.
---

![The dashboard, with sample data](dashboard.webp)

## The part that stays, and the part that leaves

A tray app is open all day and does nothing for most of it. So it should take as little memory as possible while it waits.

But the work behind it is annoying to do in C: JSON, SQLite, HTTPS and starting other tools. That's much nicer in C#. The problem with .NET is that the whole runtime stays in memory just to draw an icon.

So AiUsage is two programs in one file. The one you see is written in C. Every 10 minutes it starts the C# one, which collects everything, writes one small text file and exits. Then Windows gets all of that memory back. The C program reads the text file and draws it.

There's a test that fails when the window needs more than 20 MB. The price is that I have two languages, and a file format between them that both sides must agree on.

## The window that flashed

To get the limits, the C# part has to ask the command line tools of each provider. Some of them open a console window for a moment, even when you start them hidden. With a refresh every 10 minutes, something would flash on your screen all day.

It turns out that Windows can have more than one desktop, and I don't mean the virtual ones you switch between. A program can make a desktop that is never shown. AiUsage starts its worker there, and everything the worker starts opens its windows there too.

## Counting a token once

The history doesn't come from the providers. The tools already write a log of every session to your disk, with the token counts in it. So you just add them up, right?

Not quite. Read these logs line by line:

<div class="demo" id="demo-log">
  <p class="demo-title">Tokens used, according to the log</p>
  <div class="demo-bar"><button type="button" data-tool="Claude Code">Claude Code</button><button type="button" data-tool="Codex CLI">Codex CLI</button></div>
  <ul class="demo-list"></ul>
  <div class="demo-bar"><button type="button" data-next>Read the next line</button><span data-result aria-live="polite"></span></div>
  <div class="demo-chart"></div>
  <p class="demo-note">Made-up numbers in short lines, but the logs repeat themselves in this way and the rules are the ones in AiUsage. The Codex lines are the older kind, without an ID.</p>
</div>

Claude Code writes one answer as several lines, one for the thinking, one for the text, one for each tool call. They all carry the usage of the same answer. The first ones don't know the final output yet, so AiUsage keeps one record for each message ID, the one with the most output.

Codex does it differently. It writes the total of the whole session again and again, sometimes twice in a row. So there it skips a total that didn't change and counts only the last call. Newer versions also write a record with an ID for each answer, and then the ID decides. And when you resume a session, both tools can copy old lines into a new file.

## Only the new lines

Those logs get big, and reading 30 days of them every 10 minutes would be silly. So AiUsage remembers how far it got in each file and continues from there. A file could also have been rewritten in the meantime. It keeps a hash of the first bytes and of the bytes just before that point, and when one of them is different it reads the file from the start.

What it saves is only model names, times, counts and hashes. Your prompts are in the same logs, but they are never copied.

## No price is better than a wrong price

Most tokens in a coding session are read from a cache, and those are cheap. For Claude Opus 5.6 a cached token costs 20 times less than a new one, so the number of tokens alone says little about the money. That's why AiUsage counts four kinds of tokens and prices each one.

The prices are a table in the code, and new models come out all the time. When a model isn't in the table, the app shows a dash and writes "partial" next to the total. It would be easy to guess from a similar model, but then you'd never know which number was a guess.

![30 days by model. One of them has no known price, so it has a dash](models.webp)

## What it doesn't do

It's for Windows only. The costs are not your bill, since they leave out the subscription and any discounts. And it can only count what is on the PC: a session on another machine or in the browser is not in the history. The limits do include those, because they come from the provider.
