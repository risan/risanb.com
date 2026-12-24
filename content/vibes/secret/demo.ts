import { demo, find, html, number } from '../../../src/scripts/vibes/kit';

type Bytes = Uint8Array<ArrayBuffer>;

const PASSPHRASE_ROUNDS = 600_000;
const MAX_ATTEMPTS = 5;
const encoder = new TextEncoder();

const random = (length: number): Bytes => crypto.getRandomValues(new Uint8Array(length));
const join = (...parts: Bytes[]): Bytes => Uint8Array.from(parts.flatMap((part) => [...part]));
const same = (a: Bytes, b: Bytes) => a.every((byte, index) => byte === b[index]);

function base64url(bytes: Bytes): string {
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

async function sha256(bytes: Bytes): Promise<Bytes> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
}

/** The slow step that makes guessing expensive. */
async function stretch(passphrase: string, salt: Bytes): Promise<Bytes> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveBits']);
  const params = { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PASSPHRASE_ROUNDS };

  return new Uint8Array(await crypto.subtle.deriveBits(params, key, 256));
}

/** Makes independent values from one key: whoever has one of them learns nothing about the others. */
async function derive(key: Bytes, salt: Bytes, label: string): Promise<Bytes> {
  const base = await crypto.subtle.importKey('raw', key, 'HKDF', false, ['deriveBits']);
  const params = { name: 'HKDF', hash: 'SHA-256', salt, info: encoder.encode(label) };

  return new Uint8Array(await crypto.subtle.deriveBits(params, base, 256));
}

async function keysFor(linkKey: Bytes, salt: Bytes, passphrase: string) {
  const material = passphrase ? join(linkKey, await stretch(passphrase, salt)) : linkKey;
  const secretKey = await derive(material, salt, 'encrypt');

  return {
    aes: await crypto.subtle.importKey('raw', secretKey, 'AES-GCM', false, ['encrypt', 'decrypt']),
    openProof: await derive(material, salt, 'open'),
    linkProof: await derive(linkKey, new Uint8Array(0), 'link'),
  };
}

interface Row {
  id: string;
  ciphertext: Bytes;
  iv: Bytes;
  salt: Bytes;
  openHash: Bytes;
  linkHash: Bytes;
  passphrase: boolean;
  attempts: number;
}

function sealDemo(root: HTMLElement) {
  const text = find<HTMLInputElement>(root, '[data-text]');
  const passphrase = find<HTMLInputElement>(root, '[data-passphrase]');
  const log = find(root, '[data-log]');
  const openers = [...root.querySelectorAll<HTMLButtonElement>('[data-open]')];
  let row: Row | null = null;
  let link: { key: Bytes; passphrase: string } | null = null;

  function say(message: string, detail: string) {
    log.prepend(html('li', '', html('span', '', message), html('span', '', detail)));
  }

  function draw() {
    const server = find(root, '[data-server]');

    if (row) {
      server.replaceChildren(
        `text        ${base64url(row.ciphertext)}\n`,
        `iv          ${base64url(row.iv)}\n`,
        `salt        ${base64url(row.salt)}\n`,
        `open hash   ${base64url(row.openHash)}\n`,
        `link hash   ${base64url(row.linkHash)}\n`,
        `passphrase  ${row.passphrase ? 'yes' : 'no'}\n`,
        'views left  1',
      );
    } else {
      server.textContent = 'Nothing. The row is deleted.';
    }

    for (const opener of openers) {
      opener.disabled = row === null || (opener.dataset.open === 'passphrase' && !row.passphrase);
    }
  }

  async function create(secret: string, phrase: string) {
    const key = random(32);
    const salt = random(16);
    const iv = random(12);
    const { aes, openProof, linkProof } = await keysFor(key, salt, phrase);
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, encoder.encode(secret));
    const [openHash, linkHash] = [await sha256(openProof), await sha256(linkProof)];
    row = {
      id: base64url(random(16)),
      ciphertext: new Uint8Array(ciphertext),
      iv,
      salt,
      openHash,
      linkHash,
      passphrase: phrase !== '',
      attempts: 0,
    };
    link = { key, passphrase: phrase };
    find(root, '[data-link]').replaceChildren(`…/s/${row.id}#`, html('mark', '', base64url(key)));
    log.replaceChildren();
    draw();
  }

  async function open(how: string) {
    if (!row || !link) {
      return;
    }

    const key = link.key.slice();

    if (how === 'link') {
      key[0]! ^= 1;
    }

    const typed = how === 'passphrase' ? `${link.passphrase}?` : link.passphrase;
    const { aes, openProof, linkProof } = await keysFor(key, row.salt, typed);

    if (!same(await sha256(linkProof), row.linkHash)) {
      say('Nothing here.', 'wrong link, nothing changes');

      return;
    }

    if (!same(await sha256(openProof), row.openHash)) {
      row.attempts += 1;
      const left = MAX_ATTEMPTS - row.attempts;
      say('Wrong passphrase.', left > 0 ? `${left} ${left === 1 ? 'try' : 'tries'} left` : 'too many tries, deleted');

      if (left === 0) {
        row = null;
      }

      draw();

      return;
    }

    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: row.iv }, aes, row.ciphertext);
    say(`Opened: ${new TextDecoder().decode(plain)}`, 'last view used, deleted');
    row = null;
    draw();
  }

  // One action at a time. The keys take a moment, and until then a click would be about the old link.
  let isBusy = false;
  const run = async (action: () => Promise<void>) => {
    if (isBusy) {
      return;
    }

    isBusy = true;

    try {
      await action();
    } catch (error) {
      say('That did not work.', 'try again');
      reportError(error);
    } finally {
      isBusy = false;
    }
  };
  const createFromFields = () => run(() => create(text.value, passphrase.value));

  find(root, '[data-create]').addEventListener('click', createFromFields);

  for (const opener of openers) {
    opener.addEventListener('click', () => run(() => open(opener.dataset.open ?? '')));
  }

  createFromFields();
}

function duration(seconds: number): string {
  const YEAR = 365.25 * 86_400;
  const units: [number, string][] = [
    [YEAR, 'year'],
    [86_400, 'day'],
    [3_600, 'hour'],
    [60, 'minute'],
    [1, 'second'],
  ];

  if (seconds >= 1e6 * YEAR) {
    return 'over a million years';
  }

  for (const [size, name] of units) {
    if (seconds >= size) {
      const count = Math.round(seconds / size);

      return `${number(count)} ${name}${count === 1 ? '' : 's'}`;
    }
  }

  return 'less than a second';
}

function guessDemo(root: HTMLElement) {
  const KINDS = [
    { name: '4-digit PIN', count: 10 ** 4 },
    { name: '6 random lowercase letters', count: 26 ** 6 },
    { name: '8 random letters and digits', count: 62 ** 8 },
    { name: '4 random words from a list of 7,776', count: 7776 ** 4 },
  ];
  const speed = find<HTMLInputElement>(root, 'input');
  const button = find<HTMLButtonElement>(root, 'button');
  let secondsPerGuess = 0.2;

  function draw() {
    const factor = 10 ** Number(speed.value);
    const label = factor === 1 ? 'the same as this device' : `${number(factor)} times this device`;
    find(root, '[data-speed]').textContent = label;
    speed.setAttribute('aria-valuetext', label);
    find(root, '.demo-list').replaceChildren(
      ...KINDS.map(({ name, count }) =>
        html('li', '', html('span', '', name), html('b', '', duration((count * secondsPerGuess) / factor))),
      ),
    );
  }

  button.addEventListener('click', async () => {
    button.disabled = true;

    try {
      const start = performance.now();
      await stretch('one guess', random(16));
      secondsPerGuess = (performance.now() - start) / 1000;
      find(root, '[data-guess]').textContent = `${number(secondsPerGuess * 1000)} ms, measured on this device`;
      draw();
    } catch (error) {
      find(root, '[data-guess]').textContent = 'this browser could not measure it';
      reportError(error);
    } finally {
      button.disabled = false;
    }
  });
  speed.addEventListener('input', draw);
  draw();
}

demo('#demo-seal', sealDemo);
demo('#demo-guess', guessDemo);
