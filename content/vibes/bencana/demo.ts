import { demo, find, html } from '../../../src/scripts/vibes/kit';

interface Row {
  label: string;
  dead: number;
  missing: number;
}

// The rows and the reasons of data/corrections.csv.
const CASES = [
  {
    name: 'Pacitan, 2017',
    rows: [
      { label: '27 November, flood', dead: 25, missing: 0 },
      { label: '28 November, landslide', dead: 15, missing: 4 },
      { label: '28 November, flood', dead: 5, missing: 1 },
    ],
    news: 20,
    newsWhat: 'died, early December',
    site: 25,
    why: 'Bencana counts only the first row, also for the damaged homes.',
    url: 'https://www.cnnindonesia.com/nasional/20171201140149-20-259475/pemerintah-prioritaskan-pencarian-korban-banjir-pacitan',
  },
  {
    name: 'Purworejo, 2016',
    rows: [
      { label: '18 June, flood', dead: 46, missing: 14 },
      { label: '18 June, landslide', dead: 39, missing: 4 },
    ],
    news: 47,
    newsWhat: 'died',
    site: 43,
    why: 'Bencana counts only the landslide.',
    url: 'https://news.detik.com/berita/d-3237048/47-orang-tewas-akibat-bencana-longsor-di-purworejo',
  },
  {
    name: 'Kudus, 2014',
    rows: [
      { label: 'First entry, 19 to 22 January', dead: 12, missing: 0 },
      { label: 'Second entry', dead: 12, missing: 0 },
      { label: 'Third entry', dead: 14, missing: 0 },
    ],
    news: 12,
    newsWhat: 'victims, one landslide',
    site: 14,
    why: 'Bencana counts only the last entry.',
    url: 'https://kabar24.bisnis.com/read/20140126/78/199381/banjir-dan-longsor-di-kudus-12-tewas-dan-puluhan-ribu-mengungsi',
  },
];

const victimsOf = ({ dead, missing }: Row) => dead + missing;

function onceDemo(root: HTMLElement) {
  const bar = find(root, '[data-cases]');
  const list = find(root, '.demo-list');
  const reveal = find<HTMLButtonElement>(root, '[data-reveal]');
  const answer = find(root, '[data-answer]');
  let current = CASES[0]!;

  const count = () => {
    const boxes = [...list.querySelectorAll('input')];
    const total = current.rows.reduce((sum, row, index) => sum + (boxes[index]?.checked ? victimsOf(row) : 0), 0);
    find(root, '[data-yours]').textContent = String(total);
  };

  const explain = (open: boolean) => {
    reveal.setAttribute('aria-pressed', String(open));
    answer.textContent = open ? `It counts ${current.site} dead and missing. ${current.why}` : '';
  };

  const select = (next: (typeof CASES)[number]) => {
    current = next;

    for (const button of bar.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.textContent === current.name));
    }

    list.replaceChildren(
      ...current.rows.map((row) => {
        const box = html('input');
        box.type = 'checkbox';
        box.checked = true;
        box.addEventListener('change', count);
        const values = row.missing ? `${row.dead} dead, ${row.missing} missing` : `${row.dead} dead`;

        return html('li', '', html('label', '', box, ` ${row.label}`), html('span', '', values));
      }),
    );
    find(root, '[data-news]').textContent = String(current.news);
    find(root, '[data-news-what]').textContent = current.newsWhat;
    find<HTMLAnchorElement>(root, '[data-source]').href = current.url;
    explain(false);
    count();
  };

  bar.append(
    ...CASES.map((item) => {
      const button = html('button', '', item.name);
      button.type = 'button';
      button.addEventListener('click', () => select(item));

      return button;
    }),
  );
  reveal.addEventListener('click', () => explain(reveal.getAttribute('aria-pressed') !== 'true'));
  select(current);
}

// From data/earthquakes.csv, with the distance to Kab. Cianjur that the site shows.
const QUAKES = [
  { name: 'November 2022', magnitude: 5.6, km: 0, depth: 10 },
  { name: 'July 2006', magnitude: 7.7, km: 198, depth: 20 },
  { name: 'August 2007', magnitude: 7.5, km: 85, depth: 280 },
];

// The formula of src/lib/earthquakes.js in the repository of Bencana.
function shakingOf({ magnitude, depth, km }: { magnitude: number; depth: number; km: number }): number {
  const distance = Math.hypot(depth, km);
  const size = -0.209 + 2.042 * Math.exp(magnitude - 5);
  const loss = 1.402 * Math.log(Math.hypot(distance, size)) - (distance > 50 ? 0.078 * Math.log(distance / 50) : 0);

  return 2.085 + 1.428 * magnitude - loss;
}

function shakeDemo(root: HTMLElement) {
  const input = (name: string) => find<HTMLInputElement>(root, `[name="${name}"]`);
  const inputs = { magnitude: input('magnitude'), km: input('km'), depth: input('depth') };
  const bar = find(root, '[data-quakes]');

  const draw = () => {
    const quake = { magnitude: Number(inputs.magnitude.value), km: Number(inputs.km.value), depth: Number(inputs.depth.value) };
    const texts = { magnitude: quake.magnitude.toFixed(1), km: `${quake.km} km`, depth: `${quake.depth} km` };

    for (const key of ['magnitude', 'km', 'depth'] as const) {
      find(root, `[data-${key}]`).textContent = texts[key];
      inputs[key].setAttribute('aria-valuetext', texts[key]);
    }

    // The scale starts at 1, and the formula can go a little below it for a weak earthquake far away.
    find(root, '[data-shaking]').textContent = Math.max(1, shakingOf(quake)).toFixed(1);

    for (const [index, button] of bar.querySelectorAll('button').entries()) {
      const real = QUAKES[index]!;
      button.setAttribute(
        'aria-pressed',
        String(real.magnitude === quake.magnitude && real.km === quake.km && real.depth === quake.depth),
      );
    }
  };

  const load = (quake: (typeof QUAKES)[number]) => {
    inputs.magnitude.value = String(quake.magnitude);
    inputs.km.value = String(quake.km);
    inputs.depth.value = String(quake.depth);
    draw();
  };

  bar.append(
    ...QUAKES.map((quake) => {
      const button = html('button', '', `${quake.name}, magnitude ${quake.magnitude.toFixed(1)}`);
      button.type = 'button';
      button.addEventListener('click', () => load(quake));

      return button;
    }),
  );

  for (const each of Object.values(inputs)) {
    each.addEventListener('input', draw);
  }

  load(QUAKES[0]!);
}

demo('#demo-once', onceDemo);
demo('#demo-shake', shakeDemo);
