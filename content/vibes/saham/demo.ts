import { chart, demo, fillTable, find, scrub, svg, tooltip } from '../../../src/scripts/vibes/kit';
import PRICES from './bbca.json';

// Each row: the month, the price as traded, without the splits, and without the splits and dividends.
type Row = [string, number, number, number];
const ROWS = PRICES as unknown as Row[];

const rupiah = (value: number) => Math.round(value).toLocaleString('en');

function adjustDemo(root: HTMLElement) {
  const holder = find(root, '.demo-chart');
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
  const tip = tooltip(holder);
  let view: 1 | 2 | 3 = 1;
  const margins = { left: 46, right: 10, top: 14, bottom: 26 };
  let hover: number | null = null;

  const draw = chart(holder, 250, margins, (plot, box) => {
    const values = ROWS.map((row) => row[view]);
    const step = view === 1 ? 10_000 : 3_000;
    const top = Math.ceil(Math.max(...values) / step) * step;
    const x = (index: number) => box.left + (index / (ROWS.length - 1)) * (box.right - box.left);
    const y = (value: number) => box.bottom - (value / top) * (box.bottom - box.top);

    for (let tick = 0; tick <= top; tick += step) {
      plot.append(
        svg('line', { x1: box.left, x2: box.right, y1: y(tick), y2: y(tick), stroke: 'var(--rule)' }),
        svg('text', { x: box.left - 6, y: y(tick) + 4, 'text-anchor': 'end' }, rupiah(tick)),
      );
    }

    for (const year of [2005, 2010, 2015, 2020, 2025]) {
      const index = ROWS.findIndex(([month]) => month === `${year}-01`);
      plot.append(svg('text', { x: x(index), y: box.height - 6, 'text-anchor': 'middle' }, String(year)));
    }

    plot.append(
      svg('path', {
        d: `M${values.map((value, index) => `${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join('L')}`,
        fill: 'none',
        stroke: 'var(--two)',
        'stroke-width': 2,
        'stroke-linejoin': 'round',
      }),
    );

    const row = hover === null ? undefined : ROWS[hover];

    if (hover !== null && row) {
      plot.append(
        svg('line', { x1: x(hover), x2: x(hover), y1: box.top, y2: box.bottom, stroke: 'var(--ink-muted)' }),
        svg('circle', { cx: x(hover), cy: y(row[view]), r: 4.5, fill: 'var(--two)', stroke: 'var(--paper)', 'stroke-width': 2 }),
      );
      tip.show(x(hover), row[0], [{ value: rupiah(row[view]), label: 'rupiah' }]);
    } else {
      tip.hide();
    }
  });

  const refresh = scrub(holder, {
    label: 'Price of BBCA by month. The arrow keys move one month, Page Up and Page Down one year.',
    margins,
    points: () => ROWS.length,
    describe: (index) => `${ROWS[index]?.[0]}: ${rupiah(ROWS[index]?.[view] ?? 0)} rupiah`,
    pick: (index) => {
      hover = index;
      draw();
    },
  });

  const show = (next: 1 | 2 | 3) => {
    view = next;
    const first = ROWS[0]?.[view] ?? 1;
    const last = ROWS.at(-1)?.[view] ?? 1;
    find(root, '[data-first]').textContent = `Rp ${rupiah(first)}`;
    find(root, '[data-last]').textContent = `Rp ${rupiah(last)}`;
    find(root, '[data-times]').textContent = `${(last / first).toFixed(1)} times`;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.view) === view));
    }

    refresh();
    draw();
  };

  for (const button of buttons) {
    button.addEventListener('click', () => show(Number(button.dataset.view) as 1 | 2 | 3));
  }

  fillTable(
    find(root, 'tbody'),
    ROWS.filter(([month], index) => month.endsWith('-12') || index === 0).map((row) => [row[0], rupiah(row[1]), rupiah(row[2]), rupiah(row[3])]),
  );
  show(1);
}

const PRICE = 5950;
const LAST_YEAR = { profit: 57.537, eps: 467 };
// BBCA's own reports: net profit in trillion rupiah and earnings per share, both counted from January.
const REPORTS: Record<string, { label: string; profit: number; eps: number; profitBefore: number; epsBefore: number }> = {
  Q1: { label: '3 months', profit: 14.684, eps: 119, profitBefore: 14.146, epsBefore: 115 },
  Q2: { label: '6 months', profit: 29.534, eps: 240, profitBefore: 29.016, epsBefore: 235 },
  Q3: { label: '9 months', profit: 45.216, eps: 368, profitBefore: 43.397, epsBefore: 352 },
};

function yearDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
  let period = 'Q3';

  const draw = chart(find(root, '.demo-chart'), 196, { left: 0, right: 58, top: 2, bottom: 0 }, (plot, box) => {
    const report = REPORTS[period];

    if (!report) {
      return;
    }

    const total = report.profit + LAST_YEAR.profit - report.profitBefore;
    const bars = [
      { label: `First ${report.label} of 2026`, value: report.profit, sign: '', color: 'var(--one)' },
      { label: '+ all of 2025', value: LAST_YEAR.profit, sign: '+', color: 'var(--one)' },
      { label: `− first ${report.label} of 2025`, value: report.profitBefore, sign: '−', color: 'var(--one)' },
      { label: '= the last 12 months', value: total, sign: '', color: 'var(--two)' },
    ];

    bars.forEach(({ label, value, sign, color }, index) => {
      const y = box.top + index * 49;
      const width = (value / 62) * (box.right - box.left);
      plot.append(
        svg('text', { x: 0, y: y + 11 }, label),
        svg('rect', { x: 0, y: y + 18, width, height: 16, rx: 3, fill: color, opacity: sign === '−' ? 0.45 : 1 }),
        svg('text', { x: width + 8, y: y + 30, style: 'fill: var(--ink)' }, `${sign}${value.toFixed(1)}T`),
      );
    });

    const eps = report.eps + LAST_YEAR.eps - report.epsBefore;
    find(root, '[data-naive]').textContent = (PRICE / report.eps).toFixed(1);
    find(root, '[data-naive-note]').textContent = `5,950 ÷ ${report.eps}`;
    find(root, '[data-real]').textContent = (PRICE / eps).toFixed(1);
    find(root, '[data-real-note]').textContent = `5,950 ÷ ${eps}`;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.period === period));
    }
  });

  for (const button of buttons) {
    button.addEventListener('click', () => {
      period = button.dataset.period ?? 'Q3';
      draw();
    });
  }
}

demo('#demo-adjust', adjustDemo);
demo('#demo-year', yearDemo);
