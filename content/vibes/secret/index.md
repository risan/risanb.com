---
title: Secret
tagline: Send a password with a link that opens once and then deletes itself.
intro: It's easy to paste a password into a chat. It works, and then the password stays there for years. With Secret you paste it into a page, get a link, and send that. After the other person opens it, the link is dead.
date: 2026-11-11
group: Web apps
url: https://secret.risanb.com/
cover: ./create.webp
coverAlt: Writing a secret, with made-up data
features:
  - name: Opens once
    text: Or up to 10 times, if you choose so. After the last view the row is deleted from the database.
  - name: Expires by itself
    text: After 1 hour, 1 day, 3 days or 7 days, even when nobody opened it.
  - name: Encrypted in the browser
    text: The server gets scrambled text. It never gets the key, the passphrase or the secret.
  - name: Optional passphrase
    text: Send the link in one place and the passphrase in another. One of them alone opens nothing.
  - name: Burn now
    text: Did you send it to the wrong person? One click destroys it.
  - name: No accounts
    text: There is nothing to sign up for, and no tracking.
stack:
  - name: Web Crypto
    use: The encryption that is built into every browser. No crypto library is needed.
  - name: Astro
    use: Renders the pages and the small API.
  - name: Vue
    use: Only the two parts that do something, creating and opening.
  - name: Cloudflare Workers
    use: Runs it, on the free plan. A timer clears the expired rows.
  - name: Cloudflare D1
    use: One table with the encrypted rows.
---
## The part after the \#

A service like this has an awkward problem. It has to store your password, and the best way to not leak a password is to not have it.

So the browser makes a random key, encrypts the text with it and sends only the result. The key goes into the link, after the `#`. Browsers use that part to jump to a place on the page and never send it to a server. The person who gets the link has the key, but the server that stores the text doesn't.

This demo runs the same steps, inside this page. Create a link, look at what the server would keep, then try to open it in the wrong way first:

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

The two hashes are there because the server still has to know when it may delete something. It can't check the key, since it never sees it. So the browser makes two proofs from the key, and the server only stores a hash of each. The link proof says "I have the full link". Without it you can't open the secret, and you can't use up its attempts either. The open proof also needs the passphrase.

![The link, right after it was made. The key is the part after the #](link.webp)

## Chat apps click on links too

When you paste a link into a chat, the app often opens it first to show a preview. With a page that shows the secret right away, the preview would be the one and only view.

So opening the link doesn't open the secret. The page only asks how many views are left, and a view is used when somebody clicks the button. A preview can't do much anyway, because previews usually don't run the code of the page, and without that code nothing is opened.

There was one more case to think about: two people click at the same moment, and there is one view left. If the server first looks and then deletes, both could get it. Here the check and the countdown are one single statement in the database, so one of them is first and the other gets nothing.

## Is a short passphrase useful?

On the site you get 5 tries, so even a short one holds. It's different when somebody has the full link and also a copy of the database. Then they can guess on their own computer, as fast as they like.

That's why each guess is made slow on purpose. The passphrase goes through 600,000 rounds of hashing before it is used. You wait a moment once, but somebody who guesses waits for every try:

<div class="demo" id="demo-guess">
  <p class="demo-title">Time to try every passphrase</p>
  <div class="demo-bar"><button type="button">Measure one guess</button><span>One guess: <b data-guess>200 ms, assumed</b></span></div>
  <div class="demo-controls"><label><span>Speed of the attacker: <b data-speed></b></span><input type="range" min="0" max="6" step="1" value="3"></label></div>
  <ul class="demo-list"></ul>
  <p class="demo-note">Only for passphrases that are really random. A name with a birth year is much easier to guess.</p>
</div>

So a PIN is fine against somebody who only finds the link. For everything else, use a few random words.

## What you still have to trust

The encryption happens in code that my server sends to your browser. If I were evil, or if somebody took over the site, that code could send your secret somewhere else. Every tool of this kind has this problem, and I don't know a real way around it for a web page.

Deleted also needs a small footnote. Cloudflare keeps backups of the database for up to 30 days, so the encrypted row can live a bit longer there. Without the key in your link it's just noise.

And after the other person has opened the secret, it's theirs. They can copy it, and no link can undo that.

![After the last view, the server has already deleted its copy](opened.webp)
