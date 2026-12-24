import { chart, fillTable, find, number, svg } from '../../../src/scripts/vibes/kit';

const DAYS = ['8 Dec', '9 Dec', '10 Dec', '11 Dec', '14 Dec', '15 Dec', '16 Dec', '17 Dec'];
const BAREKSA = [1584.9496, 1585.2309, 1585.5124, 1585.7891, 1586.5847, 1586.8682, 1587.1333, 1587.4397];
// The prices on Kontan of the same days in 2026.
const KONTAN: Record<string, number[]> = {
  star: [1565.68, 1565.9, 1566.13, 1566.35, 1567.03, 1567.27, 1567.49, 1567.72],
  demina: [1584.95, 1585.23, 1585.51, 1585.79, 1586.58, 1586.87, 1587.13, 1587.44],
  maybank: [1560.36, 1560.44, 1560.54, 1560.58, 1560.61, 1560.45, 1560.49, 1560.49],
  bahana: [1574.49, 1574.73, 1574.96, 1575.2, 1575.91, 1576.14, 1576.37, 1576.6],
};

// Kontan keeps two decimals, so the prices are compared at two decimals, as in src/lib/precision.js.
const isSame = (a: number, b: number) => Math.round(a * 100) === Math.round(b * 100);

function twinDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];

  const pick = (chosen: HTMLButtonElement) => {
    const prices = KONTAN[chosen.dataset.fund ?? ''] ?? [];
    const equal = prices.filter((price, index) => isSame(price, BAREKSA[index] ?? 0)).length;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === chosen));
    }

    fillTable(
      find(root, 'tbody'),
      DAYS.map((day, index) => {
        const bareksa = BAREKSA[index] ?? 0;
        const kontan = prices[index] ?? 0;

        return [day, bareksa.toFixed(4), kontan.toFixed(2), isSame(bareksa, kontan) ? 'same' : 'no'];
      }),
    );
    find(root, '[data-result]').textContent =
      equal === DAYS.length
        ? `${equal} of ${DAYS.length} days are the same: one fund, two names`
        : `${equal} of ${DAYS.length} days are the same: another fund`;
  };

  for (const button of buttons) {
    button.addEventListener('click', () => pick(button));
  }

  pick(find<HTMLButtonElement>(root, 'button'));
}

function filesDemo(root: HTMLElement) {
  const LIMIT = 20_000;
  const LONGEST = 40_000;
  const slider = find<HTMLInputElement>(root, 'input[type="range"]');
  const kinds = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];

  const draw = chart(
    find(root, '.demo-chart'),
    74,
    { left: 0, right: 0, top: 24, bottom: 18 },
    (plot, box) => {
      const funds = Number(slider.value);
      const files = funds * kinds.filter((kind) => kind.checked).length;
      const x = (count: number) => box.left + (count / LONGEST) * (box.right - box.left);
      const fits = files <= LIMIT;

      plot.append(
        svg('rect', { x: 0, y: box.top, width: x(LONGEST), height: 26, rx: 3, fill: 'var(--sunk)' }),
        svg('rect', { x: 0, y: box.top, width: x(files), height: 26, rx: 3, fill: fits ? 'var(--one)' : 'var(--two)' }),
        svg('line', { x1: x(LIMIT), x2: x(LIMIT), y1: box.top - 6, y2: box.bottom + 6, stroke: 'var(--ink)', 'stroke-width': 1.5 }),
        svg('text', { x: x(LIMIT), y: box.top - 11, 'text-anchor': 'middle' }, 'limit: 20,000'),
        svg('text', { x: 0, y: box.height - 2 }, '0'),
        svg('text', { x: box.right, y: box.height - 2, 'text-anchor': 'end' }, '40,000 files'),
      );
      find(root, '[data-funds]').textContent = number(funds);
      find(root, '[data-files]').textContent = `${number(files)} files`;
      find(root, '[data-status]').textContent = fits
        ? `fits, with ${number(LIMIT - files)} to spare`
        : `${number(files - LIMIT)} too many, the deploy fails`;
      slider.setAttribute('aria-valuetext', `${number(funds)} funds`);
    },
  );

  slider.addEventListener('input', draw);

  for (const kind of kinds) {
    kind.addEventListener('change', draw);
  }
}

twinDemo(find(document, '#demo-twin'));
filesDemo(find(document, '#demo-files'));
