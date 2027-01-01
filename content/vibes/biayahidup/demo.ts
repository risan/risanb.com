import { chart, demo, fillTable, find, html, number, svg } from '../../../src/scripts/vibes/kit';
import DATA from './prices.json';

const rupiah = (value: number) => `Rp${number(value)}`;
/** The survey shows its prices in steps of Rp50. */
const surveyPrice = (value: number) => rupiah(Math.round(value / 50) * 50);
const mean = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length;

/** The average of the province averages, as src/lib/prices.js does it. */
function average(prices: [province: number, price: number][]): number {
  const provinces = Map.groupBy(prices, ([province]) => province);

  return mean([...provinces.values()].map((members) => mean(members.map(([, price]) => price))));
}

// Each city is [its province, the price on 23 December, the price on 24 December or 0 when it did not report].
const CITIES = DATA.chili.map(([province = 0, before = 0, after = 0]) => ({ province, before, after }));
const reported = CITIES.filter((city) => city.after);

type City = (typeof CITIES)[number];

const VIEWS = {
  reported: { before: CITIES, after: reported, price: (city: City) => city.after },
  same: { before: reported, after: reported, price: (city: City) => city.after },
  kept: { before: CITIES, after: CITIES, price: (city: City) => city.after || city.before },
};

function chiliDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
  let view: keyof typeof VIEWS = 'reported';

  const draw = chart(find(root, '.demo-chart'), 150, { left: 6, right: 6, top: 16, bottom: 18 }, (plot, box) => {
    const { after, price } = VIEWS[view];
    const counted = new Set(after);
    const x = (value: number) => box.left + ((value - 20_000) / 180_000) * (box.right - box.left);
    const stacks = new Map<number, number>();
    const line = average(after.map((city) => [city.province, price(city)]));

    for (const city of CITIES) {
      // A city that did not count stands where it was the day before.
      const value = counted.has(city) ? price(city) : city.before;
      const column = Math.round(x(value) / 7);
      const place = stacks.get(column) ?? 0;
      stacks.set(column, place + 1);
      plot.append(
        svg('circle', {
          cx: column * 7,
          cy: box.bottom - 5 - place * 6.5,
          r: 2.8,
          fill: counted.has(city) ? 'var(--one)' : 'none',
          stroke: counted.has(city) ? 'var(--one)' : 'var(--ink-muted)',
        }),
      );
    }

    plot.append(
      svg('line', { x1: x(line), x2: x(line), y1: box.top - 4, y2: box.bottom, stroke: 'var(--two)', 'stroke-width': 2 }),
      svg('text', { x: x(line) + 5, y: box.top + 4 }, 'average'),
      svg('text', { x: box.left, y: box.height - 3 }, 'Rp20,000'),
      svg('text', { x: box.right, y: box.height - 3, 'text-anchor': 'end' }, 'Rp200,000'),
    );
  });

  const update = () => {
    const { before, after, price } = VIEWS[view];
    const silent = CITIES.filter((city) => !after.includes(city));
    const now = average(after.map((city) => [city.province, price(city)]));
    const then = average(before.map((city) => [city.province, city.before]));

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.value === view));
    }

    find(root, '[data-average]').textContent = surveyPrice(now);
    find(root, '[data-cities]').textContent = 
      silent.length > 0
        ? `from ${after.length} cities. The other ${silent.length} were at ${surveyPrice(average(silent.map((city) => [city.province, city.before])))} the day before`
        : `from all ${after.length} cities`;
    find(root, '[data-change]').textContent = `${((now / then - 1) * 100).toFixed(1)}%`;
    draw();
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      view = button.value as keyof typeof VIEWS;
      update();
    });
  }

  update();
}

// The numbers of src/lib/living-wage-steps.js.
const ADULT_KCAL = 3000;
const DIET_KCAL = 2330;
const FAMILY_ADULTS = 3;
const MONTH_DAYS = 365 / 12;

const grams = DATA.foods.map(({ kcal, energy, edible }) =>
  Math.round((((kcal * ADULT_KCAL) / DIET_KCAL) * 100 * 100) / (energy * edible)),
);
const costsOf = (prices: number[]) =>
  DATA.foods.map(({ unitKg }, index) => Math.round((((grams[index] ?? 0) / 1000) * (prices[index] ?? 0)) / unitKg));

function familyDemo(root: HTMLElement) {
  const selects = ['[data-first]', '[data-second]'].map((selector) => find<HTMLSelectElement>(root, selector));
  const slider = find<HTMLInputElement>(root, 'input[type="range"]');

  selects.forEach((select, index) => {
    select.append(...DATA.places.map(({ name }) => new Option(name)));
    // Semarang and Wonogiri: one province, and a surprise.
    select.selectedIndex = 3 + index;
  });

  const update = () => {
    const share = Number(slider.value) / 100;
    const costs = selects.map((select, index) => {
      const { name, wage, prices } = DATA.places[select.selectedIndex] ?? { name: '', wage: 0, prices: [] };
      const day = costsOf(prices);
      const food = Math.round(day.reduce((total, cost) => total + cost, 0) * FAMILY_ADULTS * MONTH_DAYS);
      find(root, `[data-name="${index}"]`).textContent = `${name}, a family needs`;
      find(root, `[data-need="${index}"]`).textContent = rupiah(Math.round(food / share / 10_000) * 10_000);
      find(root, `[data-wage="${index}"]`).textContent = `minimum wage ${rupiah(wage)}`;

      return day;
    });

    find(root, '[data-share]').textContent = `${slider.value}%`;
    slider.setAttribute('aria-valuetext', `${slider.value} percent`);
    find(root, 'thead tr').replaceChildren(
      ...['Food', 'Grams', ...selects.map((select) => select.value)].map((title) => html('th', '', title)),
    );
    fillTable(
      find(root, 'tbody'),
      DATA.foods.map(({ name }, index) => [name, grams[index] ?? 0, ...costs.map((day) => rupiah(day[index] ?? 0))]),
    );
  };

  for (const select of selects) {
    select.addEventListener('change', update);
  }

  slider.addEventListener('input', update);
  update();
}

demo('#demo-chili', chiliDemo);
demo('#demo-family', familyDemo);
