import { chart, demo, fillTable, find, html, scrub, svg, tooltip } from '../../../src/scripts/vibes/kit';
import DATA from './rates.json';

// Units per 1 US dollar, the mean of each month since January 1992.
const RATES: Record<string, number[]> = { ...DATA.rates, USD: DATA.rates.EUR.map(() => 1) };
const FIRST_YEAR = 1992;
const COUNT = DATA.rates.EUR.length;

const show = (value: number) => new Intl.NumberFormat('en', { maximumSignificantDigits: 5 }).format(value);
const monthName = (index: number) =>
  new Date(Date.UTC(FIRST_YEAR, index, 1)).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Round steps for an axis from zero: 1, 2, 2.5 or 5 times a power of ten. */
function niceStep(highest: number): number {
  const rough = highest / 4;
  const power = 10 ** Math.floor(Math.log10(rough));

  return power * ([1, 2, 2.5, 5, 10].find((factor) => factor * power >= rough) ?? 10);
}

const tickText = (value: number) => new Intl.NumberFormat('en', { notation: 'compact', maximumSignificantDigits: 3 }).format(value);

function crossDemo(root: HTMLElement) {
  const holder = find(root, '.demo-chart');
  const baseSelect = find<HTMLSelectElement>(root, '[data-base]');
  const quoteSelect = find<HTMLSelectElement>(root, '[data-quote]');
  const tip = tooltip(holder);
  const margins = { left: 46, right: 10, top: 14, bottom: 26 };
  let hover: number | null = null;

  const series = () => {
    const quote = RATES[quoteSelect.value] ?? [];
    const base = RATES[baseSelect.value] ?? [];

    return quote.map((value, index) => value / (base[index] ?? 1));
  };

  const draw = chart(holder, 240, margins, (plot, box) => {
    const values = series();
    const step = niceStep(Math.max(...values));
    const top = Math.ceil(Math.max(...values) / step) * step;
    const x = (index: number) => box.left + (index / (COUNT - 1)) * (box.right - box.left);
    const y = (value: number) => box.bottom - (value / top) * (box.bottom - box.top);

    for (let tick = 0; tick <= Math.round(top / step); tick++) {
      plot.append(
        svg('line', { x1: box.left, x2: box.right, y1: y(tick * step), y2: y(tick * step), stroke: 'var(--rule)' }),
        svg('text', { x: box.left - 6, y: y(tick * step) + 4, 'text-anchor': 'end' }, tickText(tick * step)),
      );
    }

    for (const year of [1995, 2005, 2015, 2025]) {
      plot.append(svg('text', { x: x((year - FIRST_YEAR) * 12), y: box.height - 6, 'text-anchor': 'middle' }, String(year)));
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

    if (hover !== null) {
      const value = values[hover] ?? 0;
      plot.append(
        svg('line', { x1: x(hover), x2: x(hover), y1: box.top, y2: box.bottom, stroke: 'var(--ink-muted)' }),
        svg('circle', { cx: x(hover), cy: y(value), r: 4.5, fill: 'var(--two)', stroke: 'var(--paper)', 'stroke-width': 2 }),
      );
      tip.show(x(hover), monthName(hover), [{ value: show(value), label: `${quoteSelect.value} per ${baseSelect.value}` }]);
    } else {
      tip.hide();
    }
  });

  const refresh = scrub(holder, {
    label: 'Exchange rate by month. The arrow keys move one month, Page Up and Page Down one year.',
    margins,
    points: () => COUNT,
    describe: (index) => `${monthName(index)}: ${show(series()[index] ?? 0)} ${quoteSelect.value} per ${baseSelect.value}`,
    pick: (index) => {
      hover = index;
      draw();
    },
  });

  const update = () => {
    const values = series();
    const last = COUNT - 1;
    const quote = RATES[quoteSelect.value]?.[last] ?? 1;
    const base = RATES[baseSelect.value]?.[last] ?? 1;
    find(root, '[data-formula]').textContent = `${show(quote)} ÷ ${show(base)} =`;
    find(root, '[data-answer]').textContent = `${show(quote / base)} ${quoteSelect.value} per ${baseSelect.value}`;
    fillTable(
      find(root, 'tbody'),
      Array.from({ length: Math.ceil(COUNT / 12) }, (_, year) => [FIRST_YEAR + year, show(values[year * 12 + 11] ?? 0)]),
    );
    refresh();
    draw();
  };

  find(root, 'button').addEventListener('click', () => {
    [baseSelect.value, quoteSelect.value] = [quoteSelect.value, baseSelect.value];
    update();
  });
  baseSelect.addEventListener('change', update);
  quoteSelect.addEventListener('change', update);
  update();
}

// Rows of the first version of the dataset (commit 3e51db5), except the rial, which is from the current one.
const CASES = [
  {
    name: 'Venezuelan bolívar, May 2025',
    rows: [['6 May', '88.58'], ['7 May', '8,985.44'], ['8 May', '91.45']],
    real: false,
    why: 'Broken. The value is about 100 times too high for one day, and then everything is normal again.',
  },
  {
    name: 'Syrian pound, January 2026',
    rows: [['6 Jan', '11,056.78'], ['7 Jan', '11,059.57'], ['8 Jan', '110.59']],
    real: true,
    why: 'Real. Syria exchanged 100 old pounds for 1 new pound that month.',
  },
  {
    name: 'Syrian pound, one month later',
    rows: [['11 Feb', '110.55'], ['12 Feb', '11,059.58'], ['13 Feb', '111.34']],
    real: false,
    why: 'Broken. The source went back to old pounds for one day.',
  },
  {
    name: 'Mongolian tugrik, October 2025',
    rows: [['24 Oct', '3,595.87'], ['25 Oct', '0.61'], ['26 Oct', '0.61']],
    real: false,
    why: 'Broken, and it stayed broken for days. Other sources still had about 3,593.',
  },
  {
    name: 'Iranian rial, January 2026',
    rows: [['7 Jan', '42,170'], ['8 Jan', '42,185'], ['9 Jan', '555,784']],
    real: true,
    why: 'Real, but not a crash in one night. The published reference switched to another rate for the same money.',
  },
];

function jumpDemo(root: HTMLElement) {
  const list = find(root, '.demo-list');
  const [realButton, brokenButton, nextButton] = [...root.querySelectorAll<HTMLButtonElement>('button')];
  let index = 0;
  let score = 0;

  if (!realButton || !brokenButton || !nextButton) {
    return;
  }

  const ask = () => {
    const item = CASES[index];

    if (!item) {
      return;
    }

    find(root, '[data-name]').textContent = `${index + 1} of ${CASES.length}: ${item.name}`;
    list.replaceChildren(...item.rows.map(([day = '', value = '']) => html('li', '', html('span', '', day), html('span', '', value))));
    find(root, '[data-why]').textContent = 'For 1 US dollar. What do you think?';
    realButton.disabled = false;
    brokenButton.disabled = false;
    nextButton.disabled = true;
  };

  const answer = (real: boolean) => {
    const item = CASES[index];

    if (!item) {
      return;
    }

    const right = item.real === real;
    score += right ? 1 : 0;
    const last = index === CASES.length - 1;
    find(root, '[data-why]').textContent = `${right ? 'Right.' : 'No.'} ${item.why}${last ? ` You had ${score} of ${CASES.length}.` : ''}`;
    realButton.disabled = true;
    brokenButton.disabled = true;
    nextButton.disabled = false;
    nextButton.textContent = last ? 'Start again' : 'Next';
    nextButton.focus();
  };

  realButton.addEventListener('click', () => answer(true));
  brokenButton.addEventListener('click', () => answer(false));
  nextButton.addEventListener('click', () => {
    index = (index + 1) % CASES.length;

    if (index === 0) {
      score = 0;
    }

    ask();
    realButton.focus();
  });
  ask();
}

demo('#demo-cross', crossDemo);
demo('#demo-jump', jumpDemo);
