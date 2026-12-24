---
title: Secret
tagline: Send a password with a link that opens once and then deletes itself.
intro: It's easy to paste a password into a chat. It works, and then the password stays there for years. With Secret you paste it into a page, get a link, and send that. By default it opens once, and then the link is dead.
date: 2026-11-11
group: Web apps
url: https://secret.risanb.com/
cover: ./cover.webp
coverAlt: A sealed letter that opens once and then turns to ash
features:
  - name: Write
    text: Choose how many times it opens, and for how long it lives.
    shot: ./create.webp
    alt: Writing a secret, with made-up data
  - name: Send
    text: The key is a part of the link. Changed your mind? Burn it now.
    shot: ./link.webp
    alt: The link, right after it was made. The key is the part after the hash sign
  - name: Gone
    text: After the last view, the server has already deleted its copy.
    shot: ./opened.webp
    alt: An opened secret, after the last view
  - name: Optional passphrase
    text: Send the link in one place and the passphrase in another.
  - name: No accounts
    text: Nothing to sign up for, and no tracking.
before:
  when: '2015'
  text: I wrote an OAuth 1.0a library in PHP, where both sides prove that they know a secret without ever sending it. The same idea is behind the links here.
  url: https://github.com/risan/oauth1
  link: It still gets installed
stack:
  - name: Web Crypto
    use: The encryption that is built into every browser.
  - name: Astro and Vue
    use: The pages and the small API.
  - name: Cloudflare Workers
    use: Runs it, and clears the expired secrets.
  - name: Cloudflare D1
    use: One table with scrambled rows.
call: Free, without an account. The next time somebody asks for the Wi-Fi password, try it.
---
## The best way to not leak a password

It's to not have it. So the browser scrambles the text with a random key and sends only the result. The key goes into the link, after the `#`. Browsers never send that part to a server. The person with the link has the key, and the server with the text doesn't.

This demo runs the same steps inside this page. Create a link, look at what the server would keep, then try to open it in the wrong way first:

<div class="demo" id="demo-seal">
  <p class="demo-title">One secret, two places</p>
  <div class="demo-controls">
    <label><span>Secret</span><input type="text" data-text value="wifi: purple-tractor" maxlength="60" autocomplete="off" spellcheck="false"></label>
    <label><span>Passphrase (optional)</span><input type="text" data-passphrase value="tuesday" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
  </div>
  <div class="demo-bar"><button type="button" data-create>Create a new link</button></div>
  <div class="demo-split">
    <div class="demo-box"><p class="demo-sub">You send this link</p><pre data-link></pre></div>
    <div class="demo-box"><p class="demo-sub">The server keeps this</p><pre data-server></pre></div>
  </div>
  <div class="demo-bar"><button type="button" data-open="link">Change one bit of the key</button><button type="button" data-open="passphrase">Use a wrong passphrase</button><button type="button" data-open="right">Open it</button></div>
  <ul class="demo-list" data-log aria-live="polite"></ul>
  <p class="demo-note">Real encryption, but nothing leaves this page: the server is a variable. The labels and the layout are simpler than in the app.</p>
</div>

## Chat apps click on links too

When you paste a link into a chat, the app often opens it first to show a preview. With a page that shows the secret right away, the preview would be the one and only view.

So opening the link doesn't open the secret. That only happens when somebody clicks the button. And if two people click at the same moment and only one view is left, only one of them gets it.

## Is a short passphrase useful?

On the site you get 5 tries, so even a short one holds. It's different when somebody has the full link and also a copy of the database. Then they can guess as fast as they like, so each guess is made slow on purpose:

<div class="demo" id="demo-guess">
  <p class="demo-title">Time to try every passphrase</p>
  <div class="demo-bar"><button type="button">Measure one guess</button><span>One guess: <b data-guess>200 ms, assumed</b></span></div>
  <div class="demo-controls"><label><span>Speed of the attacker: <b data-speed></b></span><input type="range" min="0" max="6" step="1" value="3"></label></div>
  <ul class="demo-list"></ul>
  <p class="demo-note">Only for passphrases that are really random. A name with a birth year is much easier to guess.</p>
</div>

A PIN is fine against somebody who only finds the link. For everything else, use a few random words.

## What you still have to trust

Me, a little. The encryption happens in code that my server sends to your browser, and every tool of this kind has this problem. Cloudflare also keeps backups for up to 30 days, but without the key in your link they are just noise.

And after the other person has opened the secret, it's theirs. They can copy it, and no link can undo that.
