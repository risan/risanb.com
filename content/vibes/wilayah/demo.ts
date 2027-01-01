import { chart, demo, find, html, svg } from '../../../src/scripts/vibes/kit';

// km²: the island as printed and as corrected (data/corrections.csv), and the land of its province.
const ISLANDS = [
  { name: 'Sumba', printed: '100891.9323', province: 'East Nusa Tenggara', area: 46378.105 },
  { name: 'Seram', printed: '170369.6004', province: 'Maluku', area: 46133.832 },
  { name: 'Siberut', printed: '30812.1039', province: 'West Sumatra', area: 42107.674 },
  {
    name: 'Madura',
    printed: '40471.1777',
    province: 'East Java',
    area: 48055.876,
    // Bangkalan, Sampang, Pamekasan and Sumenep, from data/regencies.csv.
    extra: 'The four regencies of Madura add up to only 5,411 km², small islands included.',
  },
];

const show = (value: number) => new Intl.NumberFormat('en', { maximumFractionDigits: 0 }).format(value);

/** The rule of pipeline/names.py: the fourth digit from the right is a 0 that does not belong there. */
function correct(printed: string): { before: string; zero: string; after: string; value: number } {
  const at = printed.indexOf('.') - 4;
  const before = printed.slice(0, at);
  const after = printed.slice(at + 1);

  return { before, zero: printed.charAt(at), after, value: Number(before + after) };
}

function islandDemo(root: HTMLElement) {
  const bar = find(root, '[data-islands]');
  const fix = find<HTMLButtonElement>(root, '[data-fix]');
  let island = ISLANDS[0];
  let isFixed = false;

  const buttons = ISLANDS.map((item) => {
    const button = html('button', '', item.name);
    button.type = 'button';
    button.addEventListener('click', () => {
      island = item;
      isFixed = false;
      update();
    });
    bar.append(button);

    return button;
  });

  const draw = chart(find(root, '.demo-chart'), 96, { left: 0, right: 0, top: 0, bottom: 0 }, (plot, box) => {
    if (!island) {
      return;
    }

    const { value } = correct(island.printed);
    const size = isFixed ? value : Number(island.printed);
    const width = (area: number) => (area / Math.max(Number(island?.printed), island?.area ?? 0)) * box.right;
    const rows = [
      { label: `${island.name}: ${show(size)} km²`, area: size, color: isFixed ? 'var(--one)' : 'var(--two)' },
      { label: `All of ${island.province}: ${show(island.area)} km²`, area: island.area, color: 'var(--ink-muted)' },
    ];

    rows.forEach(({ label, area, color }, index) => {
      plot.append(
        svg('text', { x: 0, y: index * 50 + 12 }, label),
        svg('rect', { x: 0, y: index * 50 + 20, width: width(area), height: 20, rx: 3, fill: color }),
      );
    });
  });

  const update = () => {
    if (!island) {
      return;
    }

    const { before, zero, after, value } = correct(island.printed);
    const size = isFixed ? value : Number(island.printed);

    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(ISLANDS[index] === island)));
    fix.setAttribute('aria-pressed', String(isFixed));
    find(root, '[data-printed]').replaceChildren(before, html(isFixed ? 's' : 'mark', '', zero), after);
    find(root, '[data-verdict]').textContent =
      size > island.area
        ? `${island.name} is bigger than its whole province, which has ${show(island.area)} km².`
        : isFixed
          ? `Without the 0, ${island.name} is ${show(value)} km² and fits into the ${show(island.area)} km² of ${island.province}.`
          : `It still fits into the ${show(island.area)} km² of ${island.province}. ${island.extra ?? 'That needs a closer look.'}`;
    draw();
  };

  fix.addEventListener('click', () => {
    isFixed = !isFixed;
    update();
  });
  update();
}

// data/provinces.csv: the code of Home Affairs and the code of BPS of the six provinces in Papua.
const PROVINCES = [
  { name: 'Papua', code: '91', bps: '94' },
  { name: 'West Papua', code: '92', bps: '91' },
  { name: 'South Papua', code: '93', bps: '95' },
  { name: 'Central Papua', code: '94', bps: '96' },
  { name: 'Highland Papua', code: '95', bps: '97' },
  { name: 'Southwest Papua', code: '96', bps: '92' },
];

function codeDemo(root: HTMLElement) {
  const bar = find(root, '[data-codes]');
  const buttons: HTMLButtonElement[] = [];

  const pick = (code: string) => {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.textContent === code));
    }

    for (const element of root.querySelectorAll('[data-code]')) {
      element.textContent = code;
    }

    find(root, '[data-home]').textContent = PROVINCES.find((item) => item.code === code)?.name ?? 'Nothing';
    find(root, '[data-bps]').textContent = PROVINCES.find((item) => item.bps === code)?.name ?? 'Nothing';
  };

  for (const code of ['91', '92', '93', '94', '95', '96', '97']) {
    const button = html('button', '', code);
    button.type = 'button';
    button.addEventListener('click', () => pick(code));
    buttons.push(button);
    bar.append(button);
  }

  pick('91');
}

demo('#demo-island', islandDemo);
demo('#demo-codes', codeDemo);
