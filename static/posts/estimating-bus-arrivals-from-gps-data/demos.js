// The two demos of the post, with the measured times of 27 November to 24 December 2026.
// Minutes for the whole line, for a bus that leaves every 15 minutes from 05:00.
const LINES = {
  K2: { km: 21.2, minutes: [42, 42, 47, 51, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 59, 61, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 66, 69, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 64, 62, 59, 57, 57, 57, 57, 57, 57, 57, 57, 57] },
  K3: { km: 20.8, minutes: [50, 51, 54, 62, 66, 66, 66, 66, 66, 66, 66, 66, 68, 72, 74, 75, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 81, 85, 86, 89, 89, 89, 89, 89, 89, 89, 89, 89, 89, 89, 87, 84, 80, 75, 70, 63, 63, 63, 63, 63, 63, 63, 63, 63] },
  K4: { km: 11.6, minutes: [30, 30, 30, 35, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 43, 46, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 53, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 51, 50, 45, 45, 45, 45, 45, 45, 45, 45, 45] },
  K5: { km: 39.8, minutes: [73, 76, 80, 80, 83, 83, 83, 83, 83, 83, 83, 84, 88, 90, 93, 93, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 94, 94, 96, 96, 96, 100, 100, 100, 100, 100, 100, 100, 100, 99, 97, 94, 91, 89, 85, 84, 84, 84, 84, 84, 84, 84, 84, 84] },
};
const FIRST_DEPARTURE = 5 * 60;
const STEP = 15;
const TABLE_STEP = 2;

// The last K2 bus of each night at Kota Baru Parahyangan, in minutes after midnight.
const LAST_BUSES = [
  1202, 1202, 1203, 1203, 1203, 1204, 1204, 1204, 1215, 1215, 1232, 1241, 1244, 1252, 1259, 1264, 1266, 1269, 1269, 1276, 1303, 1310, 1328, 1328,
  1331, 1338, 1341, 1368,
];

const clock = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

function make(name, attributes = {}, text = '') {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  element.textContent = text;

  return element;
}

function fillTable(root, rows) {
  root.querySelector('tbody').replaceChildren(
    ...rows.map((cells) => {
      const row = document.createElement('tr');
      row.append(...cells.map((cell) => Object.assign(document.createElement('td'), { textContent: cell })));

      return row;
    }),
  );
}

function redrawOnResize(chart, draw) {
  let width = 0;

  new ResizeObserver(() => {
    if (chart.clientWidth !== width) {
      width = chart.clientWidth;
      draw();
    }
  }).observe(chart);
}

function dayDemo(root) {
  const select = root.querySelector('select');
  const slider = root.querySelector('input');
  const chart = root.querySelector('.ba-chart');
  const find = (name) => root.querySelector(`[data-${name}]`);

  function draw() {
    const { km, minutes } = LINES[select.value];
    const fixed = Math.round((km / 20) * 60);
    const step = Number(slider.value);
    const time = clock(FIRST_DEPARTURE + step * STEP);
    const width = chart.clientWidth;
    const height = 220;
    const box = { left: 34, right: width - 10, top: 14, bottom: height - 24 };
    const x = (index) => box.left + (index / (minutes.length - 1)) * (box.right - box.left);
    const y = (value) => box.bottom - (value / 130) * (box.bottom - box.top);
    const svg = make('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });

    slider.setAttribute('aria-valuetext', time);
    find('time').textContent = time;
    find('one').textContent = `${fixed} min`;
    find('two').textContent = `${minutes[step]} min`;

    for (const value of [0, 30, 60, 90, 120]) {
      svg.append(make('line', { x1: box.left, x2: box.right, y1: y(value), y2: y(value), stroke: 'var(--rule)' }));
      svg.append(make('text', { x: box.left - 6, y: y(value) + 4, 'text-anchor': 'end' }, value));
    }

    for (const hour of [6, 9, 12, 15, 18]) {
      svg.append(make('text', { x: x((hour * 60 - FIRST_DEPARTURE) / STEP), y: height - 6, 'text-anchor': 'middle' }, clock(hour * 60)));
    }

    const line = (values, color) => {
      const points = values.map((value, index) => `${x(index)} ${y(value)}`).join('L');
      svg.append(make('path', { d: `M${points}`, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
      svg.append(make('circle', { cx: x(step), cy: y(values[step]), r: 5, fill: color, stroke: 'var(--paper)', 'stroke-width': 2 }));
    };
    svg.append(make('line', { x1: x(step), x2: x(step), y1: box.top, y2: box.bottom, stroke: 'var(--ink-muted)', 'stroke-dasharray': '3 3' }));
    line(minutes.map(() => fixed), 'var(--one)');
    line(minutes, 'var(--two)');
    chart.replaceChildren(svg);
  }

  function showLine() {
    const { km, minutes } = LINES[select.value];
    const fixed = Math.round((km / 20) * 60);
    fillTable(root, minutes.flatMap((value, index) => (index % TABLE_STEP === 0 ? [[clock(FIRST_DEPARTURE + index * STEP), `${fixed} min`, `${value} min`]] : [])));
    draw();
  }

  function follow(event) {
    const box = chart.getBoundingClientRect();
    const share = (event.clientX - box.left - 34) / (box.width - 44);
    const before = slider.value;
    slider.value = Math.round(share * Number(slider.max));

    if (slider.value !== before) {
      draw();
    }
  }

  select.addEventListener('change', showLine);
  slider.addEventListener('input', draw);
  chart.addEventListener('click', follow);
  // A finger that moves over the chart scrolls the page.
  chart.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') {
      follow(event);
    }
  });
  select.disabled = false;
  slider.disabled = false;
  showLine();
  redrawOnResize(chart, draw);
}

function lastBusDemo(root) {
  const slider = root.querySelector('input');
  const chart = root.querySelector('.ba-chart');
  const find = (name) => root.querySelector(`[data-${name}]`);

  function draw() {
    const share = Number(slider.value);
    // Whole numbers, because (1 - 0.85) * 28 is not exact in floating point.
    const index = Math.floor(((100 - share) * LAST_BUSES.length) / 100);
    const shown = Math.floor(LAST_BUSES[index] / 5) * 5;
    const missed = LAST_BUSES.filter((time) => time < shown).length;
    const width = chart.clientWidth;
    const height = 150;
    const from = 19 * 60 + 45;
    const to = 23 * 60;
    const box = { left: 8, right: width - 8, bottom: height - 24 };
    const x = (time) => box.left + ((time - from) / (to - from)) * (box.right - box.left);
    const svg = make('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });

    slider.setAttribute('aria-valuetext', `${share}% of the nights`);
    find('share').textContent = `${share}%`;
    find('last').textContent = clock(shown);
    find('missed').textContent = missed === 0 ? 'No night' : `${missed} of ${LAST_BUSES.length} nights`;

    svg.append(make('line', { x1: box.left, x2: box.right, y1: box.bottom, y2: box.bottom, stroke: 'var(--rule)' }));

    for (const hour of [20, 21, 22, 23]) {
      svg.append(make('text', { x: x(hour * 60), y: height - 6, 'text-anchor': hour === 23 ? 'end' : 'middle' }, clock(hour * 60)));
    }

    svg.append(make('line', { x1: x(shown), x2: x(shown), y1: 4, y2: box.bottom, stroke: 'var(--ink)', 'stroke-width': 1.5 }));

    // Nights that would overlap are stacked.
    const lastAt = [];

    for (const time of LAST_BUSES) {
      const center = x(time);
      const free = lastAt.findIndex((right) => center - right >= 12);
      const level = free === -1 ? lastAt.length : free;
      const isMissed = time < shown;
      lastAt[level] = center;
      svg.append(
        make('circle', {
          cx: center,
          cy: box.bottom - 9 - level * 12,
          r: 4.5,
          fill: isMissed ? 'none' : 'var(--one)',
          stroke: isMissed ? 'var(--two)' : 'var(--one)',
          'stroke-width': 2,
        }),
      );
    }

    chart.replaceChildren(svg);
  }

  slider.addEventListener('input', draw);
  slider.disabled = false;
  fillTable(root, [...new Set(LAST_BUSES)].map((time) => [clock(time), LAST_BUSES.filter((other) => other === time).length]));
  redrawOnResize(chart, draw);
}

dayDemo(document.querySelector('#demo-day'));
lastBusDemo(document.querySelector('#demo-last'));
