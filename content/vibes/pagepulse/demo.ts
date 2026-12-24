import { chart, demo, find, giveUp, html, number, svg } from '../../../src/scripts/vibes/kit';

const VISITORS: Record<string, { ip: string; agent: string }> = {
  Ana: { ip: '203.0.113.7', agent: 'Firefox on Linux' },
  Budi: { ip: '198.51.100.24', agent: 'Safari on iPhone' },
};
const DAYS = ['Monday', 'Tuesday', 'Wednesday'];

const hex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

/** The same steps as hashVisitor() in src/utils.ts of Pagepulse. */
async function hashVisitor(salt: string, site: string, ip: string, agent: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}|${site}|${ip}|${agent}`));

  return hex(new Uint8Array(digest)).slice(0, 16);
}

function visitorsDemo(root: HTMLElement) {
  const nextDay = find<HTMLButtonElement>(root, '[data-next]');
  const list = find(root, '.demo-list');
  let day = 0;
  let salt = '';
  let rows: { day: string; hash: string }[] = [];
  let busy = Promise.resolve();

  const draw = () => {
    const visitors = new Set(rows.map(({ hash }) => hash)).size;
    find(root, '[data-day]').textContent = DAYS[day] ?? '';
    find(root, '[data-salt]').textContent = salt;
    find(root, '[data-views]').textContent = String(rows.length);
    find(root, '[data-visitors]').textContent = String(visitors);
    nextDay.textContent = day === DAYS.length - 1 ? 'Start again' : 'Next day';
    list.replaceChildren(
      ...rows.slice(-6).map((row) => html('li', '', html('span', '', row.hash), html('span', '', row.day))),
    );
  };

  const open = async (name: string) => {
    const visitor = VISITORS[name];

    if (visitor) {
      rows.push({ day: DAYS[day] ?? '', hash: await hashVisitor(salt, 'example.com', visitor.ip, visitor.agent) });
    }
  };

  const newSalt = () => {
    salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  };

  // One step after the other, so two quick clicks cannot mix their days.
  const run = (step: () => Promise<void> | void) => {
    busy = busy.then(step).then(draw).catch((error: unknown) => {
      giveUp(root);
      reportError(error);
    });
  };

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-visitor]')) {
    button.addEventListener('click', () => run(() => open(button.dataset.visitor ?? '')));
  }

  nextDay.addEventListener('click', () =>
    run(() => {
      if (day === DAYS.length - 1) {
        rows = [];
      }

      day = (day + 1) % DAYS.length;
      newSalt();
    }),
  );

  run(async () => {
    newSalt();
    await open('Ana');
    await open('Ana');
  });
}

// The limits of src/emails.ts in Pagepulse.
const SPIKE_FACTOR = 3;
const SPIKE_MIN_VIEWS = 50;
// Made-up page views for 28 days, oldest first.
const USUAL = [38, 44, 41, 52, 47, 29, 31, 40, 46, 43, 55, 45, 30, 33, 43, 48, 39, 51, 44, 28, 34, 41, 47, 45, 53, 46, 32, 35];
const BUSY_DAY = 15;
const BUSY_VIEWS = 1_400;

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;

  return ((sorted[Math.ceil(middle) - 1] ?? 0) + (sorted[Math.floor(middle)] ?? 0)) / 2;
}

function spikeDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input[type="range"]');
  const busy = find<HTMLInputElement>(root, 'input[type="checkbox"]');
  const TOP = 320;

  const draw = chart(
    find(root, '.demo-chart'),
    230,
    { left: 34, right: 4, top: 22, bottom: 22 },
    (plot, box) => {
      const today = Number(input.value);
      const days = USUAL.map((views, index) => (busy.checked && index === BUSY_DAY ? BUSY_VIEWS : views));
      const usual = median(days);
      const average = days.reduce((sum, views) => sum + views, 0) / days.length;
      const byMedian = Math.max(SPIKE_MIN_VIEWS, SPIKE_FACTOR * usual);
      const byAverage = Math.max(SPIKE_MIN_VIEWS, SPIKE_FACTOR * average);
      const y = (views: number) => box.bottom - (Math.min(views, TOP) / TOP) * (box.bottom - box.top);
      const step = (box.right - box.left) / (days.length + 1);

      for (const views of [0, 100, 200, 300]) {
        plot.append(
          svg('line', { x1: box.left, x2: box.right, y1: y(views), y2: y(views), stroke: 'var(--rule)' }),
          svg('text', { x: box.left - 6, y: y(views) + 4, 'text-anchor': 'end' }, String(views)),
        );
      }

      [...days, today].forEach((views, index) => {
        const x = box.left + index * step;
        const isToday = index === days.length;
        plot.append(
          svg('rect', {
            x: x + 1,
            y: y(views),
            width: Math.max(1, step - 2),
            height: Math.max(0, box.bottom - y(views)),
            rx: Math.min(3, step / 4),
            fill: isToday ? 'var(--two)' : 'var(--one)',
          }),
        );

        if (views > TOP) {
          plot.append(svg('text', { x: x + step / 2, y: box.top - 8, 'text-anchor': 'middle' }, `${number(views)} ↑`));
        }
      });

      const limit = (views: number, label: string, dash: string) => {
        plot.append(
          svg('line', { x1: box.left, x2: box.right, y1: y(views), y2: y(views), stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': dash }),
          svg('text', { x: box.left + 4, y: y(views) - 6, style: 'fill: var(--ink)' }, label),
        );
      };

      limit(byMedian, `3 × the median: ${number(byMedian)}`, '6 4');

      if (busy.checked) {
        limit(byAverage, `3 × the average: ${number(byAverage)}`, '2 4');
      }

      plot.append(
        svg('text', { x: box.left, y: box.bottom + 16 }, '28 days ago'),
        svg('text', { x: box.right, y: box.bottom + 16, 'text-anchor': 'end' }, 'last 24 hours'),
      );

      const sends = (needed: number) => (today >= needed ? 'Email sent' : 'No email');
      find(root, '[data-today]').textContent = number(today);
      find(root, '[data-median]').textContent = sends(byMedian);
      find(root, '[data-median-note]').textContent = `a usual day has ${number(usual)} views`;
      find(root, '[data-average]').textContent = sends(byAverage);
      find(root, '[data-average-note]').textContent = `a usual day would have ${number(average)} views`;
    },
  );

  input.addEventListener('input', draw);
  busy.addEventListener('change', draw);
}

demo('#demo-visitors', visitorsDemo);
demo('#demo-spike', spikeDemo);
