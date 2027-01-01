import { chart, demo, find, html, number, svg } from '../../../src/scripts/vibes/kit';

// The same rule for the marks as src/rows.rs in Kilat.
const FIRST_GAP = 64;
const MAX_MARKS = 65_536;
const MARK_BYTES = 16;
const ROW_BYTES = 70;
const SIZES = [10_000, 100_000, 1_000_000, 4_000_000, 14_820_000, 50_000_000, 100_000_000];

const size = (bytes: number) => {
  if (bytes < 1_000_000) {
    return `${number(bytes / 1000)} KB`;
  }

  return `${(bytes / 1_000_000).toFixed(bytes < 10_000_000 ? 1 : 0)} MB`;
};

function marksDemo(root: HTMLElement) {
  const sizeInput = find<HTMLInputElement>(root, '[data-size]');
  const placeInput = find<HTMLInputElement>(root, '[data-place]');

  const state = () => {
    const rows = SIZES[Number(sizeInput.value)] ?? SIZES[0]!;
    let gap = FIRST_GAP;

    while (Math.floor(rows / gap) + 1 > MAX_MARKS) {
      gap *= 2;
    }

    const row = 1 + Math.round((Number(placeInput.value) / 1000) * (rows - 1));
    const from = Math.floor((row - 1) / gap) * gap + 1;

    return { rows, gap, row, from, to: Math.min(rows, from + gap - 1), marks: Math.floor(rows / gap) + 1 };
  };

  const redraw = chart(find(root, '.demo-chart'), 96, { left: 0, right: 64, top: 4, bottom: 0 }, (plot, box) => {
    const { rows, marks } = state();
    const longest = (SIZES[SIZES.length - 1] ?? rows) * 8;
    const bars = [
      { label: 'The place of every row', bytes: rows * 8, color: 'var(--one)' },
      { label: 'The bookmarks of Kilat', bytes: marks * MARK_BYTES, color: 'var(--two)' },
    ];

    bars.forEach(({ label, bytes, color }, index) => {
      const y = box.top + index * 46;
      const width = Math.max(3, (bytes / longest) * (box.right - box.left));
      plot.append(
        svg('text', { x: 0, y: y + 11 }, label),
        svg('rect', { x: 0, y: y + 18, width, height: 16, rx: 3, fill: color }),
        svg('text', { x: width + 8, y: y + 30, style: 'fill: var(--ink)' }, size(bytes)),
      );
    });
  });

  const update = () => {
    const { rows, gap, row, from, to, marks } = state();
    find(root, '[data-rows]').textContent = number(rows);
    find(root, '[data-row]').textContent = number(row);
    find(root, '[data-gap]').textContent = `${number(gap)} rows`;
    find(root, '[data-read]').textContent = size((to - from + 1) * ROW_BYTES);
    find(root, '[data-range]').textContent = `rows ${number(from)} to ${number(to)}`;
    sizeInput.setAttribute('aria-valuetext', `${number(rows)} rows. Bookmarks take ${size(marks * MARK_BYTES)}, the place of every row ${size(rows * 8)}`);
    placeInput.setAttribute('aria-valuetext', `Row ${number(row)}`);
    redraw();
  };

  sizeInput.addEventListener('input', update);
  placeInput.addEventListener('input', update);
  update();
}

const HERE = 'src/checkout.js';

interface File {
  path: string;
  text: string;
  ignored?: boolean;
}

const FILES: File[] = [
  { path: 'src/dates.js', text: 'export const today = () => new Date();' },
  { path: 'src/money.js', text: 'export function formatPrice(cents) {}' },
  { path: 'src/basket.js', text: 'export class Cart {}' },
  { path: 'src/sum.js', text: 'export function total(items) {}' },
  { path: 'src/receipt.js', text: '// Print the total of the Cart.' },
  { path: 'tests/sum.test.js', text: 'function total(rows) {}' },
  { path: 'src/style.css', text: '.total { font-weight: bold; }' },
  { path: 'dist/app.js', text: 'function total(a) {}', ignored: true },
];

// As in src/definition/scan.rs: tests come after the real code, then the nearer file comes first.
const isTest = (path: string) => path.startsWith('tests/') || path.includes('.test.');
const distance = (path: string) => {
  const here = HERE.split('/');
  const there = path.split('/');
  let shared = 0;

  while (here[shared] === there[shared]) {
    shared += 1;
  }

  return here.length + there.length - 2 * shared;
};

function findDemo(root: HTMLElement) {
  const buttons = root.querySelectorAll('button');

  const show = (name: string) => {
    const declares = new RegExp(`(function|class|const) ${name}\\b`);
    const found = FILES.filter(({ path, text, ignored }) => !ignored && path.endsWith('.js') && declares.test(text)).sort(
      (a, b) => Number(isTest(a.path)) - Number(isTest(b.path)) || distance(a.path) - distance(b.path),
    );

    const verdict = (file: File) => {
      if (file.ignored) {
        return 'skipped: in .gitignore';
      }

      if (!file.path.endsWith('.js')) {
        return 'skipped: another language';
      }

      if (!file.text.includes(name)) {
        return 'letters not in it';
      }

      if (!found.includes(file)) {
        return 'read: no definition';
      }

      return found.length === 1 ? 'defined here' : `defined here, number ${found.indexOf(file) + 1}`;
    };

    find(root, '.demo-list').replaceChildren(
      ...FILES.map((file) => {
        const path = found.includes(file) ? html('mark', '', file.path) : html('span', '', file.path);

        return html('li', '', path, html('span', '', verdict(file)));
      }),
    );
    find(root, '[data-result]').textContent =
      found.length === 1 ? `One definition of ${name}, so Kilat jumps to ${found[0]!.path}` : `${found.length} definitions of ${name}, so you get a list, with the test last`;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.value === name));
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => show(button.value));
  }

  show('total');
}

demo('#demo-marks', marksDemo);
demo('#demo-find', findDemo);
