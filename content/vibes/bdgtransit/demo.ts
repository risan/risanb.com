import { chart, demo, find, svg } from '../../../src/scripts/vibes/kit';
import { LINES, type Line } from './k4';

// The same limits, projection and order of rules as BDG Transit.
const MAX_OFFSET_M = 150;
const MAX_HEADING_DIFFERENCE_DEG = 60;
const METERS_PER_MINUTE = 20_000 / 60;
const METERS_PER_DEGREE_LATITUDE = 111_320;
const METERS_PER_DEGREE_LONGITUDE = METERS_PER_DEGREE_LATITUDE * Math.cos((-6.9 * Math.PI) / 180);

/** How far an arrow key moves the bus. */
const STEP_M = 50;
/** How far the bus can go past the ends of the lines. */
const EDGE_M = 100;

type Point = [x: number, y: number];

interface Segment {
  from: Point;
  to: Point;
  startM: number;
  lengthM: number;
  bearing: number;
}

const toMeters = ([lat, lon]: [number, number]): Point => [
  lon * METERS_PER_DEGREE_LONGITUDE,
  lat * METERS_PER_DEGREE_LATITUDE,
];

function segmentsOf(line: Line): Segment[] {
  const points = line.coords.map(toMeters);
  let startM = 0;

  return points.slice(1).map((to, index) => {
    const from = points[index]!;
    const lengthM = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const bearing = ((Math.atan2(to[0] - from[0], to[1] - from[1]) * 180) / Math.PI + 360) % 360;
    const segment = { from, to, startM, lengthM, bearing };
    startM += lengthM;

    return segment;
  });
}

const ROADS = LINES.map((line) => ({ ...line, segments: segmentsOf(line) }));

const distanceText = (meters: number) =>
  meters < 1000 ? `${Math.max(10, Math.round(meters / 10) * 10)} m` : `${(meters / 1000).toFixed(1)} km`;

function angleBetween(a: number, b: number): number {
  const difference = Math.abs(a - b) % 360;

  return difference > 180 ? 360 - difference : difference;
}

/** The nearest point of the line. With a heading, only the parts that run roughly the same way count. */
function project(segments: Segment[], [x, y]: Point, heading?: number) {
  let best: { alongM: number; offsetM: number } | null = null;

  for (const { from, to, startM, lengthM, bearing } of segments) {
    if (lengthM === 0 || (heading !== undefined && angleBetween(bearing, heading) > MAX_HEADING_DIFFERENCE_DEG)) {
      continue;
    }

    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const t = Math.max(0, Math.min(1, ((x - from[0]) * dx + (y - from[1]) * dy) / lengthM ** 2));
    const offsetM = Math.hypot(x - (from[0] + t * dx), y - (from[1] + t * dy));

    if (!best || offsetM < best.offsetM) {
      best = { alongM: startM + t * lengthM, offsetM };
    }
  }

  return best;
}

function directionDemo(root: HTMLElement) {
  const place = find<HTMLInputElement>(root, '[data-place]');
  const heading = find<HTMLInputElement>(root, '[data-heading]');
  const sign = find<HTMLSelectElement>(root, 'select');
  const holder = find(root, '.demo-chart');
  const all = ROADS.flatMap(({ segments }) => segments.flatMap(({ from, to }) => [from, to]));
  const west = Math.min(...all.map(([x]) => x));
  const east = Math.max(...all.map(([x]) => x));
  const south = Math.min(...all.map(([, y]) => y));
  const north = Math.max(...all.map(([, y]) => y));
  let bus: Point = [0, 0];
  let unproject: (x: number, y: number) => Point = () => bus;

  /** Puts the bus on the line to UNPAD, so the slider follows a real street. */
  const follow = () => {
    const { segments } = ROADS[0]!;
    const last = segments.at(-1)!;
    const alongM = (Number(place.value) / 100) * (last.startM + last.lengthM);
    const { from, to, startM, lengthM } = segments.findLast((segment) => segment.startM <= alongM) ?? last;
    const t = lengthM === 0 ? 0 : (alongM - startM) / lengthM;
    bus = [from[0] + t * (to[0] - from[0]), from[1] + t * (to[1] - from[1])];
    place.setAttribute('aria-valuetext', `${place.value}% of the way to UNPAD`);
  };

  /** The slider only knows the line to UNPAD, so it shows the nearest place on it and says how far the bus is from there. */
  const syncPlace = () => {
    const { segments } = ROADS[0]!;
    const last = segments.at(-1)!;
    const { alongM, offsetM } = project(segments, bus)!;
    place.value = String(Math.round((alongM / (last.startM + last.lengthM)) * 100));
    const beside = offsetM >= 10 ? `, ${distanceText(offsetM)} beside that line` : '';
    place.setAttribute('aria-valuetext', `${place.value}% of the way to UNPAD${beside}`);
  };

  /** Moves the bus, but not out of the drawing. */
  const moveBus = (x: number, y: number) => {
    const inside = (value: number, low: number, high: number) => Math.min(high + EDGE_M, Math.max(low - EDGE_M, value));
    bus = [inside(x, west, east), inside(y, south, north)];
    syncPlace();
    draw();
  };

  const decide = () => {
    const degrees = Number(heading.value);
    const candidates = ROADS.map((road) => ({ road, bySign: road.to === sign.value }));
    const announced = candidates.find(({ bySign }) => bySign);
    const onSign = announced && project(announced.road.segments, bus);

    if (announced && onSign && onSign.offsetM <= MAX_OFFSET_M) {
      return { road: announced.road, ...onSign, reason: 'The sign names the destination, so the heading is not needed.' };
    }

    const [best] = ROADS.flatMap((road) => {
      const found = project(road.segments, bus, degrees);

      return found && found.offsetM <= MAX_OFFSET_M ? [{ road, ...found }] : [];
    }).sort((a, b) => a.offsetM - b.offsetM);

    if (!best) {
      return null;
    }

    const shared = ROADS.every(({ segments }) => project(segments, bus)!.offsetM <= MAX_OFFSET_M);
    const reason = shared
      ? 'Both lines are here, so the heading decides.'
      : 'Only this line is here, and the bus drives the same way.';

    return { ...best, reason };
  };

  const draw = chart(holder, 400, { left: 14, right: 14, top: 22, bottom: 22 }, (plot, box) => {
    const scale = Math.min((box.right - box.left) / (east - west), (box.bottom - box.top) / (north - south));
    const left = (box.left + box.right - scale * (east - west)) / 2;
    const x = (value: number) => left + (value - west) * scale;
    const y = (value: number) => box.bottom - (value - south) * scale;
    unproject = (px, py) => [west + (px - left) / scale, south + (box.bottom - py) / scale];

    const result = decide();
    const path = (segments: Segment[]) =>
      `M${segments.map(({ from }) => `${x(from[0])} ${y(from[1])}`).join('L')}L${x(segments.at(-1)!.to[0])} ${y(segments.at(-1)!.to[1])}`;

    for (const { segments } of ROADS) {
      plot.append(svg('path', { d: path(segments), fill: 'none', stroke: 'var(--rule)', 'stroke-width': 4, 'stroke-linejoin': 'round' }));
    }

    if (result) {
      const { segments, stops, to } = result.road;
      plot.append(svg('path', { d: path(segments), fill: 'none', stroke: 'var(--one)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));

      for (const [, alongM] of stops) {
        const segment = segments.findLast(({ startM }) => startM <= alongM) ?? segments.at(-1)!;
        const t = segment.lengthM === 0 ? 0 : Math.min(1, (alongM - segment.startM) / segment.lengthM);
        plot.append(svg('circle', { cx: x(segment.from[0] + t * (segment.to[0] - segment.from[0])), cy: y(segment.from[1] + t * (segment.to[1] - segment.from[1])), r: 3, fill: 'var(--paper)', stroke: 'var(--one)', 'stroke-width': 1.5 }));
      }

      const next = stops.find(([, alongM]) => alongM > result.alongM);
      const remainingM = next ? next[1] - result.alongM : 0;
      const minutes = remainingM / METERS_PER_MINUTE;
      find(root, '[data-result]').textContent = `To ${to}`;
      find(root, '[data-next]').textContent = next
        ? `${minutes < 1 ? 'Arriving at' : 'Next stop:'} ${next[0]}, ${distanceText(remainingM)}${minutes < 1 ? '' : `, about ${Math.round(minutes)} min`}`
        : 'This is the last stop.';
      find(root, '[data-reason]').textContent = result.reason;
    } else {
      const near = ROADS.some(({ segments }) => project(segments, bus)!.offsetM <= MAX_OFFSET_M);
      find(root, '[data-result]').textContent = 'Not shown on the route';
      find(root, '[data-next]').textContent = '';
      find(root, '[data-reason]').textContent = near
        ? 'It is on the street, but it drives in a direction that no line has here.'
        : `It is more than ${MAX_OFFSET_M} meters away from the lines.`;
    }

    // Both ends of the corridor, for orientation.
    const [first, second] = [ROADS[0]!.segments[0]!.from, ROADS[0]!.segments.at(-1)!.to];
    plot.append(
      svg('text', { x: x(first[0]), y: y(first[1]) + 18, 'text-anchor': 'middle' }, 'Leuwipanjang'),
      svg('text', { x: Math.min(x(second[0]) + 10, box.right - 32), y: y(second[1]) + 14 }, 'UNPAD'),
    );

    const marker = svg('g', { transform: `translate(${x(bus[0])} ${y(bus[1])}) rotate(${heading.value})`, style: 'cursor: grab; touch-action: none' });
    marker.append(
      svg('circle', { r: 20, fill: 'transparent' }),
      svg('path', { d: 'M0 -17L6 -7H-6Z', fill: 'var(--two)' }),
      svg('circle', { r: 8, fill: 'var(--two)', stroke: 'var(--paper)', 'stroke-width': 2 }),
    );
    plot.append(marker);
    find(root, '[data-degrees]').textContent = `${heading.value}°`;
    heading.setAttribute('aria-valuetext', `${heading.value} degrees, 0 is north`);
  });

  const moveTo = (event: PointerEvent) => {
    const bounds = holder.getBoundingClientRect();
    moveBus(...unproject(event.clientX - bounds.left, event.clientY - bounds.top));
  };

  // The chart is drawn again on each move, so the pointer belongs to the holder and not to the marker.
  let dragging: number | null = null;
  holder.addEventListener('pointerdown', (event) => {
    if (dragging !== null) {
      return;
    }

    dragging = event.pointerId;
    holder.setPointerCapture(event.pointerId);
    moveTo(event);
  });
  holder.addEventListener('pointermove', (event) => {
    if (event.pointerId === dragging) {
      moveTo(event);
    }
  });

  for (const type of ['pointerup', 'pointercancel'] as const) {
    holder.addEventListener(type, (event) => {
      if (event.pointerId === dragging) {
        dragging = null;
      }
    });
  }

  holder.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: [-STEP_M, 0], ArrowRight: [STEP_M, 0], ArrowUp: [0, STEP_M], ArrowDown: [0, -STEP_M] }[event.key];

    if (step) {
      event.preventDefault();
      moveBus(bus[0] + step[0]!, bus[1] + step[1]!);
    }
  });

  place.addEventListener('input', () => {
    follow();
    draw();
  });
  heading.addEventListener('input', draw);
  sign.addEventListener('change', draw);
  follow();
}

function relayDemo(root: HTMLElement) {
  const people = find<HTMLInputElement>(root, 'input');
  const buttons = [...root.querySelectorAll('button')];
  let relay = false;

  const draw = chart(find(root, '.demo-chart'), 210, { left: 8, right: 8, top: 26, bottom: 10 }, (plot, box) => {
    const count = Number(people.value);
    const middle = (box.top + box.bottom) / 2;
    const gap = Math.min(12, (box.bottom - box.top - 12) / Math.max(1, count - 1));
    const visitors = Array.from(
      { length: count },
      (_, index) => [box.left + 8 + ((index * 3) % 5) * 15, middle + (index - (count - 1) / 2) * gap] as const,
    );
    const source = box.right - 34;
    const hub = (box.left + box.right) / 2 + 20;

    for (const [x, y] of visitors) {
      plot.append(svg('line', { x1: x, y1: y, x2: relay ? hub : source, y2: middle, stroke: relay ? 'var(--one)' : 'var(--two)', 'stroke-width': 1, opacity: 0.55 }));
    }

    if (relay && count > 0) {
      plot.append(svg('line', { x1: hub, y1: middle, x2: source, y2: middle, stroke: 'var(--two)', 'stroke-width': 3 }));
    }

    for (const [x, y] of visitors) {
      plot.append(svg('circle', { cx: x, cy: y, r: 5, fill: 'var(--ink-muted)', stroke: 'var(--paper)', 'stroke-width': 1.5 }));
    }

    if (relay) {
      plot.append(
        svg('circle', { cx: hub, cy: middle, r: 17, fill: 'var(--paper)', stroke: 'var(--one)', 'stroke-width': 2, 'stroke-dasharray': count === 0 ? '4 4' : 'none' }),
        svg('text', { x: hub, y: box.top - 12, 'text-anchor': 'middle' }, count === 0 ? 'Relay, asleep' : 'Relay'),
      );
    }

    plot.append(
      svg('circle', { cx: source, cy: middle, r: 17, fill: 'var(--paper)', stroke: 'var(--ink-muted)', 'stroke-width': 2 }),
      svg('text', { x: box.left, y: box.top - 12 }, 'Visitors'),
      svg('text', { x: box.right, y: box.top - 12, 'text-anchor': 'end' }, 'Bus data'),
    );

    const connections = relay ? Math.min(1, count) : count;
    find(root, '[data-people]').textContent = String(count);
    find(root, '[data-count]').textContent = String(connections);

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String((button.value === 'relay') === relay));
    }
  });

  people.addEventListener('input', draw);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      relay = button.value === 'relay';
      draw();
    });
  }
}

demo('#demo-direction', directionDemo);
demo('#demo-relay', relayDemo);
