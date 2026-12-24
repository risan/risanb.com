import { find, svg, chart, fillTable } from '../../../src/scripts/vibes/kit';
import original from './desert-original.webp?url';
import portra from './desert-portra-400.webp?url';
import trix from './desert-tri-x-400.webp?url';
import velvia from './desert-velvia-50.webp?url';

function compareDemo(root: HTMLElement) {
  const FILMS: Record<string, { image: string; about: string }> = {
    'Portra 400': { image: portra, about: 'Kodak Portra 400, a colour negative. Soft contrast, warm ground.' },
    'Velvia 50': { image: velvia, about: 'Fujifilm Velvia 50, a slide film. Deep sky, strong contrast.' },
    'Tri-X 400': { image: trix, about: 'Kodak Tri-X 400, black and white, with visible grain.' },
  };
  const film = find<HTMLImageElement>(root, '[data-film]');
  const slider = find<HTMLInputElement>(root, 'input');
  const buttons = [...root.querySelectorAll('button')];
  find<HTMLImageElement>(root, '[data-original]').src = original;

  function show(name: string) {
    const chosen = FILMS[name];

    if (!chosen) {
      return;
    }

    film.src = chosen.image;
    film.alt = `The same photo on ${name}`;
    find(root, '[data-about]').textContent = chosen.about;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.textContent === name));
    }
  }

  function draw() {
    find(root, '[data-frame]').style.setProperty('--at', `${slider.value}%`);
    slider.setAttribute('aria-valuetext', `${slider.value}% original, ${100 - Number(slider.value)}% film`);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => show(button.textContent ?? ''));
  }

  slider.addEventListener('input', draw);
  show('Portra 400');
  draw();
}

/**
 * Screen values of a gray scale from FilmLab's own engine, in 1/1000: from 6 stops under a gray card to 6 stops
 * above it, in half stops. One row for each stop of extra light. Film data: CC BY-SA 4.0, see the page.
 */
const PORTRA_400 = [
  [36, 37, 40, 46, 55, 70, 95, 131, 180, 241, 317, 402, 501, 611, 719, 820, 891, 941, 969, 985, 995, 999, 1000, 1000, 1000],
  [30, 33, 38, 46, 60, 80, 108, 143, 189, 244, 311, 400, 501, 622, 734, 830, 897, 940, 971, 986, 996, 1000, 1000, 1000, 1000],
  [28, 32, 39, 50, 65, 84, 109, 139, 178, 232, 299, 392, 501, 617, 728, 816, 892, 938, 969, 986, 994, 999, 1000, 1000, 1000],
  [29, 35, 43, 53, 67, 83, 105, 136, 174, 232, 306, 394, 501, 608, 723, 817, 892, 939, 966, 981, 989, 993, 996, 997, 998],
  [31, 37, 44, 54, 65, 83, 105, 138, 182, 237, 310, 395, 500, 616, 732, 825, 887, 929, 951, 964, 972, 976, 979, 980, 980],
];
/** A slide is not corrected afterwards, so more light only moves along this one curve. */
const VELVIA_50 = [
  1, 1, 2, 3, 7, 16, 39, 84, 144, 214, 292, 375, 468, 570, 672, 764, 836, 883, 906, 916, 919, 920, 921, 921, 921,
];
const GRAY = 0.184;
const GRAY_INDEX = 12;
/** Two steps of an 8-bit picture. With less than that between them, two patches look the same. */
const VISIBLE = 2 / 255;

const encode = (light: number) => (light <= 0.0031308 ? light * 12.92 : 1.055 * light ** (1 / 2.4) - 0.055);

function sensor(extra: number): number[] {
  return VELVIA_50.map((_, index) => {
    const light = GRAY * 2 ** ((index - GRAY_INDEX) / 2);

    return encode(Math.min(1, Math.min(1, light * 2 ** extra) / 2 ** extra));
  });
}

/** Stops above the gray card that still differ from the next darker patch. */
function detail(values: number[]): number {
  let index = GRAY_INDEX;

  while (index + 1 < values.length && values[index + 1]! - values[index]! >= VISIBLE) {
    index += 1;
  }

  return (index - GRAY_INDEX) / 2;
}

function lightDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input');
  const draw = chart(find(root, '.demo-chart'), 206, { left: 0, right: 0, top: 0, bottom: 18 }, (plot, box) => {
    const extra = Number(input.value);
    const rows = [
      { name: 'Portra 400, negative', values: PORTRA_400[extra]!.map((value) => value / 1000) },
      {
        name: 'Velvia 50, slide',
        values: VELVIA_50.map((_, index) => VELVIA_50[Math.min(index + extra * 2, VELVIA_50.length - 1)]! / 1000),
      },
      { name: 'Digital, darkened', values: sensor(extra) },
    ];
    const step = box.right / VELVIA_50.length;
    const summary: string[] = [];

    rows.forEach(({ name, values }, index) => {
      const y = index * 62;
      const stops = detail(values);
      const text = stops === 0 ? 'no detail above gray' : `detail to +${stops} stops`;
      summary.push(`${name}: ${text}`);
      plot.append(svg('text', { x: 0, y: y + 11 }, name), svg('text', { x: box.right, y: y + 11, 'text-anchor': 'end', style: 'fill: var(--ink)' }, text));

      values.forEach((value, patch) => {
        const level = Math.round(value * 255);
        plot.append(svg('rect', { x: patch * step, y: y + 18, width: step + 0.5, height: 32, fill: `rgb(${level} ${level} ${level})` }));
      });
      plot.append(svg('rect', { x: 0.5, y: y + 18, width: box.right - 1, height: 32, fill: 'none', stroke: 'var(--rule)' }));
    });

    for (const stop of [-6, -3, 0, 3, 6]) {
      const x = (stop * 2 + GRAY_INDEX + 0.5) * step;
      const anchor = stop === -6 ? 'start' : stop === 6 ? 'end' : 'middle';
      plot.append(svg('text', { x: stop === -6 ? 0 : stop === 6 ? box.right : x, y: box.height - 4, 'text-anchor': anchor }, stop === 0 ? 'gray card' : `${stop > 0 ? '+' : ''}${stop}`));
    }

    find(root, '[data-extra]').textContent = extra === 0 ? 'correct' : `+${extra} ${extra === 1 ? 'stop' : 'stops'}, ${2 ** extra} times the light`;
    input.setAttribute('aria-valuetext', `${find(root, '[data-extra]').textContent}. ${summary.join('. ')}`);
    fillTable(
      find(root, 'tbody'),
      [-6, -4, -2, 0, 1, 2, 3, 4, 5, 6].map((stop) => [
        stop > 0 ? `+${stop}` : stop,
        ...rows.map(({ values }) => `${Math.round(values[stop * 2 + GRAY_INDEX]! * 100)}%`),
      ]),
    );
  });

  input.addEventListener('input', draw);
}

compareDemo(find(document, '#demo-film'));
lightDemo(find(document, '#demo-light'));
