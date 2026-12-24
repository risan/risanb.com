// The two demos of the post. The numbers are the defaults of Ooops! and the
// rows that D1 reported for its queries.
const LIMIT = 100_000;
const SENDS_PER_HOUR = 120;
const ROWS_PER_REPEAT = 3;
const PROJECT_CAP = 5_000;
// Until the alert email is sent, each repeat also writes the alert index.
const ALERT_CHECK_HOURS = 5 / 60;
// The email itself: the interval, the cleared mark with its index entry, and
// the usage counter.
const ALERT_ROWS = 4;

const number = (value) => Math.round(value).toLocaleString('en');
const about = (value) => number(Number(value.toPrecision(3)));

function clock(hours) {
  const seconds = Math.round(hours * 3600);
  const minutes = Math.floor(seconds / 60);

  if (minutes === 0) {
    return `${seconds} s`;
  }

  if (minutes < 10) {
    return `${minutes} min ${seconds % 60} s`;
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
}

function make(name, attributes = {}, text = '') {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  element.textContent = text;

  return element;
}

function writesDemo(root) {
  const RATES = [1, 2, 5, 10, 20, 50];
  const TABS = [1, 2, 5, 10, 25, 50];
  const [rateInput, tabsInput] = root.querySelectorAll('input');
  const chart = root.querySelector('.oo-chart');
  const tip = root.querySelector('.oo-tip');
  const find = (name) => root.querySelector(`[data-${name}]`);
  let hover = null;

  function draw() {
    const rate = RATES[rateInput.value];
    const tabs = TABS[tabsInput.value];
    const eventsPerHour = rate * tabs * 3600;
    const full = LIMIT / eventsPerHour;
    const capped = PROJECT_CAP / (tabs * SENDS_PER_HOUR);
    const perEvent = (hour) => Math.min(LIMIT, eventsPerHour * hour);
    // The first send writes 3 rows more, one of them for the first sample.
    // After that there is one new sample per hour.
    const perIssue = (hour) => {
      if (hour === 0) {
        return 0;
      }

      const active = Math.min(hour, capped);
      const sends = tabs * SENDS_PER_HOUR * active;
      const waiting = tabs * SENDS_PER_HOUR * Math.min(active, ALERT_CHECK_HOURS);

      return sends * ROWS_PER_REPEAT + 3 + Math.ceil(active) - 1 + waiting + ALERT_ROWS;
    };

    rateInput.setAttribute('aria-valuetext', `${rate} per second`);
    tabsInput.setAttribute('aria-valuetext', `${tabs}`);
    find('rate').textContent = rate;
    find('tabs').textContent = tabs;
    find('one').textContent = full < 24 ? `Limit reached after ${clock(full)}` : `${number(perEvent(24))} rows`;
    find('one-note').textContent = full < 24 ? 'then every D1 query fails' : 'in one day';
    find('two').textContent = `About ${about(perIssue(24))} rows`;
    find('two-note').textContent = capped < 24 ? `project cap reached after ${clock(capped)}` : 'in one day';

    const width = chart.clientWidth;
    const height = 250;
    const box = { left: 42, right: width - 10, top: 22, bottom: height - 24 };
    const x = (hour) => box.left + (hour / 24) * (box.right - box.left);
    const y = (rows) => box.bottom - (rows / 110_000) * (box.bottom - box.top);
    const svg = make('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });

    if (full < 24) {
      svg.append(make('rect', { x: x(full), y: box.top, width: box.right - x(full), height: box.bottom - box.top, fill: 'var(--one)', opacity: 0.08 }));

      if (box.right - x(full) > 230) {
        svg.append(make('text', { x: (x(full) + box.right) / 2, y: y(56_000), 'text-anchor': 'middle' }, 'D1 would be down until midnight'));
      }
    }

    for (const rows of [0, 25_000, 50_000, 75_000]) {
      svg.append(make('line', { x1: box.left, x2: box.right, y1: y(rows), y2: y(rows), stroke: 'var(--rule)' }));
      svg.append(make('text', { x: box.left - 6, y: y(rows) + 4, 'text-anchor': 'end' }, rows ? `${rows / 1000}K` : '0'));
    }

    for (const hour of [0, 6, 12, 18, 24]) {
      svg.append(make('text', { x: x(hour), y: height - 6, 'text-anchor': hour === 24 ? 'end' : 'middle' }, `${hour}h`));
    }

    svg.append(make('line', { x1: box.left, x2: box.right, y1: y(LIMIT), y2: y(LIMIT), stroke: 'var(--ink-muted)', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }));
    svg.append(make('text', { x: box.right, y: y(LIMIT) - 6, 'text-anchor': 'end' }, 'D1 free plan: 100,000 rows'));

    const line = (points, color) => {
      const [endX, endY] = points.at(-1);
      svg.append(make('path', { d: `M${points.map((point) => point.join(' ')).join('L')}`, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      svg.append(make('circle', { cx: endX, cy: endY, r: 4.5, fill: color, stroke: 'var(--paper)', 'stroke-width': 2 }));
    };
    const until = Math.min(24, full);
    line([[x(0), y(0)], [x(until), y(perEvent(until))]], 'var(--one)');
    line([0, Math.min(24, capped), 24].map((hour) => [x(hour), y(perIssue(hour))]), 'var(--two)');

    tip.hidden = hover === null;

    if (hover !== null) {
      svg.append(make('line', { x1: x(hover), x2: x(hover), y1: box.top, y2: box.bottom, stroke: 'var(--ink-muted)' }));
      const rows = tip.querySelectorAll('b');
      rows[0].textContent = `${hover}h`;
      rows[1].textContent = number(perEvent(hover));
      rows[2].textContent = about(perIssue(hover));
      const beside = hover > 12 ? x(hover) - tip.offsetWidth - 10 : x(hover) + 10;
      tip.style.left = `${Math.max(0, Math.min(beside, width - tip.offsetWidth))}px`;
    }

    chart.querySelector('svg')?.remove();
    chart.prepend(svg);
    root.querySelector('tbody').replaceChildren(...Array.from({ length: 25 }, (_, hour) => {
      const row = document.createElement('tr');
      row.append(...[`${hour}h`, number(perEvent(hour)), about(perIssue(hour))].map((text) => {
        const cell = document.createElement('td');
        cell.textContent = text;

        return cell;
      }));

      return row;
    }));
  }

  chart.addEventListener('pointermove', (event) => {
    const { left, width } = chart.getBoundingClientRect();
    hover = Math.min(24, Math.max(0, Math.round(((event.clientX - left - 42) / (width - 52)) * 24)));
    draw();
  });
  chart.addEventListener('pointerleave', () => {
    hover = null;
    draw();
  });
  rateInput.addEventListener('input', draw);
  tabsInput.addEventListener('input', draw);
  new ResizeObserver(draw).observe(chart);
}

// The same steps as client/src/fingerprint.ts in the Ooops! repository.
function fnv1a64(text) {
  let hash = 0xcbf29ce484222325n;

  for (const byte of new TextEncoder().encode(text)) {
    hash = ((hash ^ BigInt(byte)) * 0x100000001b3n) & 0xffffffffffffffffn;
  }

  return hash.toString(16).padStart(16, '0');
}

function groupingDemo(root) {
  const BUILDS = [
    ['BxQ3k9aZ', 'Dk2_vR7m', '1:4821', '1:9034', 's', 'n', 'r'],
    ['C7hTq0Lw', 'aP5xZe1N', '1:4907', '1:9120', 'l', 'u', 't'],
    ['m4KdR8yU', 'Q9sWb3Jc', '1:5113', '1:9377', 'd', 'i', 'e'],
    ['Zt6VnE2o', 'h1GfYx8A', '1:5108', '1:9402', 'c', 'o', 'a'],
    ['pL0cJ5iS', 'T3uMr7Kq', '1:5260', '1:9518', 'f', 'p', 'n'],
  ];
  const button = root.querySelector('button');
  const clean = root.querySelector('[data-hash]');
  const ignore = root.querySelector('[data-names]');
  const [trace, hashed] = root.querySelectorAll('pre');
  const list = root.querySelector('.oo-issues');
  const status = root.querySelector('[data-status]');
  let deployed = 1;

  const files = ([cart, index]) => (clean.checked ? ['cart.js', 'index.js'] : [`cart-${cart}.js`, `index-${index}.js`]);
  const names = ([, , , , add, click]) => (ignore.checked ? ['_', '_'] : [add, click]);
  const input = (build) => `error\nTypeError\n${names(build)[0]} ${files(build)[0]}\n${names(build)[1]} ${files(build)[1]}${ignore.checked ? '\n_.addItem is not a function' : ''}`;

  function changed(text) {
    const mark = document.createElement('mark');
    mark.textContent = text;

    return mark;
  }

  function draw() {
    const build = BUILDS[deployed - 1];
    const [cart, index, first, second, add, click, variable] = build;
    trace.replaceChildren('TypeError: ', changed(variable), '.addItem is not a function\n  at ', changed(add), ' (cart-', changed(cart), '.js:', changed(first), ')\n  at ', changed(click), ' (index-', changed(index), '.js:', changed(second), ')');
    hashed.textContent = input(build);

    const issues = new Map();

    for (const each of BUILDS.slice(0, deployed)) {
      const fingerprint = fnv1a64(input(each));
      issues.set(fingerprint, (issues.get(fingerprint) ?? 0) + 1);
    }

    list.replaceChildren(...[...issues].map(([fingerprint, builds]) => {
      const item = document.createElement('li');
      const count = document.createElement('span');
      count.textContent = `${builds} ${builds === 1 ? 'build' : 'builds'}`;
      item.append(fingerprint, count);

      return item;
    }));
    status.textContent = `${issues.size} ${issues.size === 1 ? 'issue' : 'issues'} after ${deployed} ${deployed === 1 ? 'build' : 'builds'}`;
    button.textContent = deployed === BUILDS.length ? 'Start again' : 'Deploy a new build';
  }

  button.addEventListener('click', () => {
    deployed = deployed === BUILDS.length ? 1 : deployed + 1;
    draw();
  });
  clean.addEventListener('change', draw);
  ignore.addEventListener('change', draw);
  draw();
}

writesDemo(document.getElementById('demo-writes'));
groupingDemo(document.getElementById('demo-grouping'));
