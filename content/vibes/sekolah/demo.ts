import { demo, find, number, svg } from '../../../src/scripts/vibes/kit';
import DATA from './points.json';

type Name = keyof typeof DATA.points;

// Longitude and latitude of each shared point.
const POINTS: Record<Name, { at: [number, number]; about: string }> = {
  sea: { at: [114.421, -5.444], about: 'One school of that district keeps the point. The others get an empty field.' },
  ministry: { at: [106.802, -6.226], about: 'The address is Jalan Sudirman in Jakarta.' },
  mirror: { at: [114.421, 5.444], about: 'The same numbers, now north of the equator, near Borneo.' },
};

// 10 units for each degree, from 94° to 142° east and from 7° north to 12° south.
const x = (longitude: number) => (longitude - 94) * 10;
const y = (latitude: number) => (7 - latitude) * 10;

const middle = (index: number): [number, number] => {
  const [longitude = 0, latitude = 0] = DATA.regencies[index] ?? [];

  return [x(longitude), y(latitude)];
};

function pointsDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
  const map = svg('svg', { viewBox: '0 0 480 190', 'aria-hidden': 'true', style: 'display: block; width: 100%; height: auto' });
  find(root, '[data-map]').append(map);

  const pick = (button: HTMLButtonElement) => {
    const name = button.value as Name;
    const { schools, provinces, regencies } = DATA.points[name];
    const { at, about } = POINTS[name];
    const [left, top] = [x(at[0]), y(at[1])];
    const marked = new Set(regencies);

    for (const other of buttons) {
      other.setAttribute('aria-pressed', String(other === button));
    }

    map.replaceChildren(
      ...regencies.map((index) => {
        const [toLeft, toTop] = middle(index);

        return svg('line', { x1: left, y1: top, x2: toLeft, y2: toTop, stroke: 'var(--two)', 'stroke-width': 0.5, opacity: 0.35 });
      }),
      ...DATA.regencies.map((_, index) => {
        const [cx, cy] = middle(index);

        return svg('circle', { cx, cy, r: 1.6, fill: marked.has(index) ? 'var(--two)' : 'var(--ink-muted)' });
      }),
      svg('circle', { cx: left, cy: top, r: 6, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }),
    );
    find(root, '[data-result]').textContent =
      `${number(schools)} schools, from ${regencies.length} regencies in ${provinces} provinces.`;
    find(root, '[data-about]').textContent = about;
  };

  for (const button of buttons) {
    button.addEventListener('click', () => pick(button));
  }

  pick(find<HTMLButtonElement>(root, 'button'));
}

/** The rule of scrapers/build.js, checkPosition. A point outside the district is dropped before it. */
function judge(where: string, villages: number): [string, string] {
  if (where === 'outside') {
    return ['Empty', 'A point outside the district of the school does not count.'];
  }

  if (villages > 2) {
    return ['Empty', 'Schools of many villages with one point: somebody made it up.'];
  }

  if (where === 'village') {
    return ['A point, in its village', 'The map draws it as a full dot.'];
  }

  return villages === 1
    ? ['A point, only in its district', 'The map draws it as an open dot.']
    : ['Empty', 'With two villages on one point, only the school in its own village can be right.'];
}

function ruleDemo(root: HTMLElement) {
  const chosen = { where: 'village', villages: '1' };
  const groups = [
    { key: 'where', buttons: [...root.querySelectorAll<HTMLButtonElement>('[data-where] button')] },
    { key: 'villages', buttons: [...root.querySelectorAll<HTMLButtonElement>('[data-villages] button')] },
  ] as const;

  const update = () => {
    for (const { key, buttons } of groups) {
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.value === chosen[key]));
      }
    }

    const [verdict, why] = judge(chosen.where, Number(chosen.villages));
    find(root, '[data-verdict]').textContent = verdict;
    find(root, '[data-why]').textContent = why;
  };

  for (const { key, buttons } of groups) {
    for (const button of buttons) {
      button.addEventListener('click', () => {
        chosen[key] = button.value;
        update();
      });
    }
  }

  update();
}

demo('#demo-points', pointsDemo);
demo('#demo-rule', ruleDemo);
