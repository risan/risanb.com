import { chart, demo, find, html, number, svg } from '../../../src/scripts/vibes/kit';
import routes from './routes.json';

const LOOKS = [
  { name: 'Topographic', paper: '#f7f5ef', ink: '#2b2a26', line: '#f04b3a', hill: '#d8d2c2' },
  { name: 'Night', paper: '#12161c', ink: '#e9eef2', line: '#ffb703', hill: '#26313c' },
  { name: 'Dune', paper: '#ecd9b6', ink: '#4a3016', line: '#1d4ed8', hill: '#d5b784' },
  { name: 'Alpenglow', paper: '#ffffff', ink: '#3a2a35', line: '#c2410c', hill: '#f1cfd3' },
];

/** A row of buttons of which one is pressed. */
function choose(holder: HTMLElement, names: string[], picked: (index: number) => void): (index: number | null) => void {
  const buttons = names.map((name, index) => {
    const button = html('button', '', name);
    button.type = 'button';
    button.addEventListener('click', () => {
      press(index);
      picked(index);
    });

    return button;
  });
  const press = (index: number | null) => {
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
  };

  holder.append(...buttons);

  return press;
}

const path = (points: number[][]) => `M${points.map(([x, y]) => `${x} ${y}`).join('L')}`;

demo('#demo-poster', (root) => {
  const stage = find(root, '.stage');
  let look = LOOKS[0]!;
  let route = 0;
  let own: number[][] | null = null;

  const draw = () => {
    const chosen = routes[route]!;
    const points = own ?? chosen.points.map(([x = 0, y = 0]) => [200 + x * 0.3, 190 + y * 0.3]);
    const heights = own ? null : chosen.points.map(([, , height = 0]) => height);
    const length = own
      ? own.slice(1).reduce((sum, [x = 0, y = 0], index) => sum + Math.hypot(x - own![index]![0]!, y - own![index]![1]!), 0) / 40
      : chosen.km;
    const label = `${own ? 'A poster of your own line' : `A poster of ${chosen.name}, ${chosen.place}`}, ${length.toFixed(1)} km`;
    const poster = svg('svg', { viewBox: '0 0 400 500', role: 'img', 'aria-label': label });
    poster.append(svg('rect', { width: 400, height: 500, fill: look.paper }));

    // Hills around the route, only for the picture.
    for (let ring = 7; ring > 0; ring -= 1) {
      const outline = Array.from({ length: 60 }, (_, step) => {
        const angle = (step / 60) * Math.PI * 2;
        const radius = ring * 27 * (1 + 0.16 * Math.sin(angle * 3 + route) + 0.09 * Math.cos(angle * 5 + ring * 0.4));

        return [(200 + Math.cos(angle) * radius).toFixed(1), (190 + Math.sin(angle) * radius * 0.82).toFixed(1)];
      });
      poster.append(svg('path', { d: `M${outline.map((point) => point.join(' ')).join('L')}Z`, fill: ring === 7 ? look.hill : 'none', 'fill-opacity': 0.35, stroke: look.hill, 'stroke-width': 1.4 }));
    }

    if (points.length > 1) {
      const line = { d: path(points), fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      poster.append(svg('path', { ...line, stroke: look.paper, 'stroke-width': 9 }), svg('path', { ...line, stroke: look.line, 'stroke-width': 4.5 }));
    }

    if (heights) {
      const low = Math.min(...heights);
      const span = Math.max(60, Math.max(...heights) - low);
      const profile = heights.map((height, index) => [(32 + (index / (heights.length - 1)) * 336).toFixed(1), (478 - ((height - low) / span) * 34).toFixed(1)]);
      poster.append(svg('path', { d: `M32 482L${profile.map((point) => point.join(' ')).join('L')}L368 482Z`, fill: look.hill }));
    }

    const text = (content: string, x: number, y: number, size: number, extra = {}) =>
      svg('text', { x, y, 'font-size': size, fill: look.ink, style: `font-family: ${size > 20 ? 'var(--font-serif)' : 'var(--font-mono)'}`, ...extra }, content);
    poster.append(
      text(own ? 'My own route' : chosen.name, 32, 406, 30),
      text(own ? 'Drawn by hand' : chosen.place, 32, 428, 12, { opacity: 0.7 }),
      text(`${length.toFixed(1)} km`, 368, 428, 14, { 'text-anchor': 'end' }),
    );
    stage.replaceChildren(poster);
  };

  const pressRoute = choose(find(root, '[data-routes]'), routes.map(({ name }) => name), (index) => {
    route = index;
    own = null;
    draw();
  });
  const pressLook = choose(find(root, '[data-looks]'), LOOKS.map(({ name }) => name), (index) => {
    look = LOOKS[index]!;
    draw();
  });

  /** The pointer that draws, and what was on the poster before it. */
  let pointer: number | null = null;
  let before: number[][] | null = null;
  const place = (event: PointerEvent) => {
    const { left, top, width } = stage.firstElementChild!.getBoundingClientRect();
    const zoom = 400 / width;

    const inside = (value: number, end: number) => Math.min(end, Math.max(0, Math.round(value * zoom)));

    return [inside(event.clientX - left, 400), inside(event.clientY - top, 372)];
  };

  // The poster is drawn again on each move, so its frame listens.
  stage.addEventListener('pointerdown', (event) => {
    if (pointer !== null || !(event.target as Element).closest('svg')) {
      return;
    }

    event.preventDefault();
    stage.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    before = own;
    own = [place(event)];
  });
  stage.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer || !own) {
      return;
    }

    const [x = 0, y = 0] = place(event);
    const [lastX = 0, lastY = 0] = own.at(-1)!;

    if (Math.hypot(x - lastX, y - lastY) > 4) {
      own.push([x, y]);
      pressRoute(null);
      draw();
    }
  });

  for (const name of ['pointerup', 'pointercancel'] as const) {
    stage.addEventListener(name, (event) => {
      if (event.pointerId !== pointer) {
        return;
      }

      pointer = null;

      // A click or an interrupted line brings back what was there.
      if (name === 'pointercancel' || !own || own.length < 3) {
        own = before;
        pressRoute(own ? null : route);
        draw();
      }
    });
  }

  pressRoute(0);
  pressLook(0);
  draw();
});

/** The rule of GPXTopo: average 5 points, then only count a climb once it is at least 3 metres. */
function climb(heights: number[]): number {
  const smooth = heights.map((_, index) => {
    const near = heights.slice(Math.max(0, index - 2), index + 3);

    return near.reduce((sum, height) => sum + height, 0) / near.length;
  });
  let pivot = smooth[0] ?? 0;
  let total = 0;

  for (const height of smooth) {
    if (Math.abs(height - pivot) >= 3) {
      total += Math.max(0, height - pivot);
      pivot = height;
    }
  }

  return total;
}

const everyStep = (heights: number[]) => heights.slice(1).reduce((sum, height, index) => sum + Math.max(0, height - heights[index]!), 0);

demo('#demo-climb', (root) => {
  const slider = find<HTMLInputElement>(root, 'input');
  // The same noise for each route and each position of the slider.
  const noise = Array.from({ length: 300 }, (_, index) => {
    const wave = Math.sin(index * 127.1 + 11.7) * 43758.5453;

    return (wave - Math.floor(wave)) * 2 - 1;
  });
  let heights = routes[1]!.points.map(([, , height = 0]) => height);
  const measured = () => heights.map((height, index) => height + noise[index]! * Number(slider.value));

  const redraw = chart(find(root, '.demo-chart'), 150, { left: 44, right: 4, top: 10, bottom: 12 }, (plot, box) => {
    const shown = measured();
    const low = Math.min(...heights) - 6;
    const high = Math.max(...heights) + 6;
    const y = (height: number) => box.bottom - ((height - low) / (high - low)) * (box.bottom - box.top);
    const line = (values: number[]) => path(values.map((height, index) => [Math.round((box.left + (index / (values.length - 1)) * (box.right - box.left)) * 10) / 10, Math.round(y(height) * 10) / 10]));

    for (const height of [low + 6, high - 6]) {
      plot.append(
        svg('line', { x1: box.left, x2: box.right, y1: y(height), y2: y(height), stroke: 'var(--rule)' }),
        svg('text', { x: box.left - 6, y: y(height) + 4, 'text-anchor': 'end' }, `${number(height)} m`),
      );
    }

    plot.append(svg('path', { d: line(shown), fill: 'none', stroke: 'var(--two)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  });

  const update = () => {
    const amount = Number(slider.value);
    find(root, '[data-noise]').textContent = amount === 0 ? 'none' : `up to ${amount} m`;
    find(root, '[data-naive]').textContent = `${number(everyStep(measured()))} m`;
    find(root, '[data-ours]').textContent = `${number(climb(measured()))} m`;
    find(root, '[data-real]').textContent = `${number(climb(heights))} m`;
    redraw();
  };

  const press = choose(find(root, '[data-routes]'), routes.map(({ name }) => name), (index) => {
    heights = routes[index]!.points.map(([, , height = 0]) => height);
    update();
  });
  slider.addEventListener('input', update);
  press(1);
  update();
});
