import { chart, demo, find, html, number, svg } from '../../../src/scripts/vibes/kit';

// The same bucket rule as src/filter/hash_set.rs in PicoGuard.
const HASHES_PER_BUCKET = 16;
const MAX_BUCKET_BITS = 16;
const RESIDUAL_BYTES = 6;
const STRING_HEADER_BYTES = 24;
const AVERAGE_NAME_BYTES = 19;

const bucketBits = (names: number) =>
  Math.min(MAX_BUCKET_BITS, Math.floor(Math.log2(Math.max(2, names / HASHES_PER_BUCKET))));

function memoryDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input');
  const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`;

  const draw = chart(
    find(root, '.demo-chart'),
    146,
    { left: 0, right: 64, top: 4, bottom: 0 },
    (plot, box) => {
      const names = Number(input.value);
      const bars = [
        { label: 'Every name as a string', bytes: names * (STRING_HEADER_BYTES + AVERAGE_NAME_BYTES), color: 'var(--one)' },
        { label: 'A 64-bit number for each name', bytes: names * 8, color: 'var(--one)' },
        { label: 'PicoGuard', bytes: names * RESIDUAL_BYTES + (2 ** bucketBits(names) + 1) * 4, color: 'var(--two)' },
      ];
      const longest = Number(input.max) * (STRING_HEADER_BYTES + AVERAGE_NAME_BYTES);

      bars.forEach(({ label, bytes, color }, index) => {
        const y = box.top + index * 50;
        const width = Math.max(3, (bytes / longest) * (box.right - box.left));
        plot.append(
          svg('text', { x: 0, y: y + 11 }, label),
          svg('rect', { x: 0, y: y + 19, width, height: 16, rx: 3, fill: color }),
          svg('text', { x: width + 8, y: y + 31, style: 'fill: var(--ink)' }, megabytes(bytes)),
        );
      });
      find(root, '[data-count]').textContent = number(names);
      input.setAttribute('aria-valuetext', `${number(names)} names. ${bars.map(({ label, bytes }) => `${label}: ${megabytes(bytes)}`).join(', ')}`);
    },
  );

  input.addEventListener('input', draw);
}

/** FNV-1a. Its first bits are uneven for short names, so they are mixed once more. */
function hash(name: string): bigint {
  const mask = 0xffffffffffffffffn;
  let value = 0xcbf29ce484222325n;

  for (const byte of new TextEncoder().encode(name)) {
    value = ((value ^ BigInt(byte)) * 0x100000001b3n) & mask;
  }

  value ^= value >> 32n;

  return (value * 0x9fb21c651e98df25n) & mask;
}

function lookupDemo(root: HTMLElement) {
  const RULES = ['doubleclick.net', 'app-measurement.com', 'scorecardresearch.com', 'adnxs.com', 'google-analytics.com'];
  const BITS = BigInt(bucketBits(450_000));

  /** The first bits only choose the bucket, and the next 48 are stored in it. The last two are thrown away. */
  const place = (name: string) => {
    const value = hash(name);

    return `bucket ${value >> (64n - BITS)} · ${((value >> (16n - BITS)) & 0xffffffffffffn).toString(16).padStart(12, '0')}`;
  };

  const blocked = new Set(RULES.map(place));
  const input = find<HTMLInputElement>(root, 'input');

  const draw = () => {
    const name = input.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/[/:?#].*$/, '');
    const parts = name.split('.').filter(Boolean);
    const candidates = parts.map((_, index) => parts.slice(index).join('.'));
    const match = candidates.find((candidate) => blocked.has(place(candidate)));

    find(root, '.demo-list').replaceChildren(
      ...candidates.map((candidate) => {
        const found = blocked.has(place(candidate));
        const result = html('span', '', `${place(candidate)} · ${found ? 'found' : 'no'}`);

        return html('li', '', found ? html('mark', '', candidate) : html('span', '', candidate), result);
      }),
    );

    if (candidates.length === 0) {
      find(root, '[data-result]').textContent = 'Type a name';
    } else {
      find(root, '[data-result]').textContent = match ? `Blocked by the rule for ${match}` : 'Allowed';
    }
  };

  input.addEventListener('input', draw);

  for (const button of root.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      input.value = button.textContent ?? '';
      draw();
    });
  }

  draw();
}

demo('#demo-memory', memoryDemo);
demo('#demo-lookup', lookupDemo);
