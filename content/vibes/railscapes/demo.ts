import { chart, demo, find, html, number, svg } from '../../../src/scripts/vibes/kit';
import track from './track.json';
import bridges from './trains.json';

// One point every 10 metres: x, z and the height, from 380 to 1,240 m along the line.
const FIRST = 380;
const STEP = 10;
// Where the head of the train is when the slider is at 0.
const START = 560;
const VIADUCT = [645, 755] as const;
/** The place where the line passes under itself, up on the viaduct and down below it. */
const CROSSING = [688, 1105] as const;
// Two locomotives and six panorama coaches.
const CARS = [16.9, 16.9, 16.5, 16.5, 16.5, 16.5, 16.5, 16.5];
const TRAIN = CARS.reduce((sum, length) => sum + length, 0);
const [EAST, SOUTH] = [0, 1].map((axis) => track.map((point) => point[axis]!)) as [number[], number[]];
const LEFT = Math.min(...EAST);
const WIDE = Math.max(...EAST) - LEFT;
const TOP = Math.min(...SOUTH);
const TALL = Math.max(...SOUTH) - TOP;

function at(distance: number): { x: number; z: number; height: number } {
  const position = Math.min(track.length - 1.001, Math.max(0, (distance - FIRST) / STEP));
  const index = Math.floor(position);
  const share = position - index;
  const [x = 0, z = 0, height = 0] = track[index]!.map((value, axis) => value + (track[index + 1]![axis]! - value) * share);

  return { x, z, height };
}

function heading(distance: number): number {
  const from = at(distance - 6);
  const to = at(distance + 6);

  return Math.atan2(to.z - from.z, to.x - from.x);
}

/** Degrees that the line has turned to the right between two places. */
function turned(from: number, to: number): number {
  let total = 0;

  for (let distance = from; distance < to; distance += STEP) {
    const change = heading(Math.min(to, distance + STEP)) - heading(distance);
    total += Math.atan2(Math.sin(change), Math.cos(change));
  }

  return (total * 180) / Math.PI;
}

demo('#demo-spiral', (root) => {
  const slider = find<HTMLInputElement>(root, 'input');

  const redraw = chart(find(root, '[data-plan]'), 330, { left: 0, right: 0, top: 0, bottom: 0 }, (plot, box) => {
    // The widest line needs some room at the edges.
    const scale = Math.min((box.width - 16) / WIDE, (box.height - 16) / TALL);
    const left = (box.width - WIDE * scale) / 2;
    const top = (box.height - TALL * scale) / 2;
    const point = (distance: number) => {
      const { x, z } = at(distance);

      return `${(left + (x - LEFT) * scale).toFixed(1)} ${(top + (z - TOP) * scale).toFixed(1)}`;
    };
    const line = (from: number, to: number) => {
      const points = [];

      for (let distance = from; distance < to; distance += 4) {
        points.push(point(distance));
      }

      return `M${[...points, point(to)].join('L')}`;
    };
    const rail = (from: number, to: number, bridge = false) => {
      if (bridge) {
        plot.append(svg('path', { d: line(from, to), fill: 'none', stroke: 'var(--ink-muted)', 'stroke-width': 15 }));
      }

      plot.append(
        svg('path', { d: line(from, to), fill: 'none', stroke: bridge ? 'var(--paper)' : 'var(--rule)', 'stroke-width': bridge ? 11 : 9 }),
        svg('path', { d: line(from, to), fill: 'none', stroke: 'var(--ink-muted)', 'stroke-width': 1.5 }),
      );
    };
    const head = START + Number(slider.value);
    const train = (from: number, to: number) => {
      let front = head;

      CARS.forEach((length, index) => {
        const middle = front - length / 2;
        front -= length;

        if (middle >= from && middle < to) {
          const car = line(middle - length / 2 + 0.8, middle + length / 2 - 0.8);
          plot.append(svg('path', { d: car, fill: 'none', stroke: index < 2 ? '#7d1410' : '#c9231c', 'stroke-width': 8, 'stroke-linejoin': 'round' }));
        }
      });
    };

    // From the lowest part to the highest, so the viaduct hides the train below it.
    rail(VIADUCT[1], FIRST + (track.length - 1) * STEP);
    train(VIADUCT[1], Infinity);
    rail(FIRST, VIADUCT[0]);
    train(-Infinity, VIADUCT[0]);
    rail(VIADUCT[0], VIADUCT[1], true);
    train(VIADUCT[0], VIADUCT[1]);
  });

  const update = () => {
    const head = START + Number(slider.value);
    const { height } = at(head);
    const above = height - at(CROSSING[1]).height;
    const level = `${Math.abs(above).toFixed(1)} m ${above < -0.05 ? 'lower' : 'higher'}`;
    const turn = `${number(Math.max(0, turned(START, head)))}°`;
    find(root, '[data-height]').textContent = level;
    find(root, '[data-distance]').textContent = `${number(head - START)} m`;
    find(root, '[data-turn]').textContent = turn;
    slider.setAttribute('aria-valuetext', `${number(head - START)} metres on the rails, ${level} than the lower track, turned ${turn} to the right`);
    const below = head - TRAIN < CROSSING[1] && head > CROSSING[1];
    find(root, '[data-where]').textContent =
      head > VIADUCT[0] && head - TRAIN < VIADUCT[1]
        ? 'On the viaduct, nine arches in a curve.'
        : below
          ? `Under the viaduct. ${number(CROSSING[1] - CROSSING[0])} m of rails later, the train is ${(at(CROSSING[0]).height - at(CROSSING[1]).height).toFixed(1)} m lower at the same place.`
          : head <= VIADUCT[0]
            ? 'Coming down the hillside.'
            : head <= CROSSING[1]
              ? 'Going around the meadow.'
              : 'Out into the valley.';
    redraw();
  };

  slider.addEventListener('input', update);
  update();
});

demo('#demo-trains', (root) => {
  const MINUTE = 60_000;
  const DAY = 24 * 60;
  const slider = find<HTMLInputElement>(root, 'input');
  const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
  const formats = bridges.map(({ zone }) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }));

  const waitText = (wait: number) => {
    const [hours, minutes] = [Math.floor(wait / 60), wait % 60];

    return wait === 0 ? 'now' : `in ${hours > 0 ? `${hours} h ` : ''}${minutes} min`;
  };

  const minuteOf = (index: number, time: number) => {
    const [hour = 0, minute = 0] = formats[index]!.format(time).split(':').map(Number);

    return hour * 60 + minute;
  };

  /** In minutes. Between now and the train, the clocks there can change. */
  const waitFor = (index: number, at: number, now: number) => {
    const wait = (at - minuteOf(index, now) + DAY) % DAY;
    const miss = (at - minuteOf(index, now + wait * MINUTE) + DAY + DAY / 2) % DAY - DAY / 2;

    return wait + miss;
  };

  let shown = '';

  const draw = () => {
    const now = Date.now() + Number(slider.value) * 60 * MINUTE;
    const rows = bridges.map(({ bridge, country, passes }, index) => {
      const local = minuteOf(index, now);
      const trains = (passes as [number, string, string][]).map(([at, train, to]) => ({ wait: waitFor(index, at, now), train, to }));
      const next = trains.reduce((first, other) => (other.wait < first.wait ? other : first));

      return { ...next, bridge, country, local };
    });
    rows.sort((one, other) => one.wait - other.wait);
    const ahead = Number(slider.value) === 0 ? 'now' : `${slider.value} h`;
    const [first] = rows;
    const state = JSON.stringify([ahead, rows]);

    // A screen reader that reads the list should not lose its place for nothing.
    if (state === shown) {
      return;
    }

    shown = state;
    slider.setAttribute('aria-valuetext', `${ahead}. First ${first!.bridge}, ${first!.train} to ${first!.to}, ${waitText(first!.wait)}`);
    find(root, '.demo-list').replaceChildren(
      ...rows.map(({ bridge, country, local, wait, train, to }) =>
        html('li', '', html('span', '', html('b', '', bridge), `, ${country}, ${clock(local)}`, html('br'), `${train} to ${to}`), html('b', '', waitText(wait))),
      ),
    );
    find(root, '[data-ahead]').textContent = ahead;
  };

  slider.addEventListener('input', draw);
  setInterval(draw, 10_000);
  draw();
});
