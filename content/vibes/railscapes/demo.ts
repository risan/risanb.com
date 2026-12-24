import { chart, demo, find, number, svg } from '../../../src/scripts/vibes/kit';
import track from './track.json';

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
    const scale = Math.min(box.width / 330, 1.45);
    const point = (distance: number) => {
      const { x, z } = at(distance);

      return `${(box.width / 2 + x * scale).toFixed(1)} ${(box.height / 2 - 6 + z * scale).toFixed(1)}`;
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
    find(root, '[data-height]').textContent = `${Math.max(0, height - at(CROSSING[1]).height).toFixed(1)} m`;
    find(root, '[data-distance]').textContent = `${number(head - START)} m`;
    find(root, '[data-turn]').textContent = `${number(Math.max(0, turned(START, head)))}°`;
    const below = head - 132 < CROSSING[1] && head > CROSSING[1];
    find(root, '[data-where]').textContent =
      head > VIADUCT[0] && head - 132 < VIADUCT[1]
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
