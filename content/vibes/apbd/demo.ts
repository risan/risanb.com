import { demo, fillTable, find, html } from '../../../src/scripts/vibes/kit';

interface Region {
  name: string;
  people: number;
  spending: number;
  staff: number;
  goods: number;
  capital: number;
  transfers: number;
}

// Actual spending of 2025 in rupiah, from data/budgets/2025.csv in the repository of APBD.
const PAIRS: Record<string, [Region, Region]> = {
  cities: [
    { name: 'Kota Surabaya', people: 3_018_022, spending: 10_550_195_770_285, staff: 3_070_762_831_564, goods: 5_001_810_070_173, capital: 2_057_223_173_975, transfers: 0 },
    { name: 'Kota Sabang', people: 42_793, spending: 533_492_683_802, staff: 247_673_616_719, goods: 167_441_815_816, capital: 50_003_588_731, transfers: 54_771_254_307 },
  ],
  regencies: [
    { name: 'Kab. Bogor', people: 5_809_790, spending: 11_821_715_146_746, staff: 3_480_806_204_602, goods: 4_163_187_002_772, capital: 1_701_443_072_179, transfers: 1_716_473_701_525 },
    { name: 'Kab. Supiori', people: 27_965, spending: 642_228_679_467, staff: 253_570_734_297, goods: 231_780_592_015, capital: 72_878_477_770, transfers: 65_809_161_143 },
  ],
};

const rupiah = (value: number) => {
  const [size, unit] = value >= 1e12 ? [1e12, 'trillion'] : value >= 1e9 ? [1e9, 'billion'] : [1e6, 'million'];

  return `Rp${Number((value / size).toPrecision(3))} ${unit}`;
};

const times = (big: number, small: number) => (big / small).toFixed(1);

function compareDemo(root: HTMLElement) {
  const pairButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-pairs] button')];
  const viewButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-views] button')];
  let pair = 'cities';
  let view = 'total';

  const draw = () => {
    const regions = PAIRS[pair]!;
    const valueOf = (region: Region) => (view === 'person' ? region.spending / region.people : region.spending);
    const highest = Math.max(...regions.map(valueOf));

    find(root, '[data-regions]').replaceChildren(
      ...regions.map((region) => {
        const box = html('div', 'demo-box', html('p', 'demo-sub', `${region.name}, ${region.people.toLocaleString('en')} people`));

        if (view === 'hundred') {
          const { spending, staff, goods, capital, transfers } = region;
          const rows = [
            ['Staff', staff],
            ['Goods and services', goods],
            ['Investment', capital],
            ['Villages and other regions', transfers],
            ['Other', spending - staff - goods - capital - transfers],
          ] as const;
          box.append(
            html(
              'ul',
              'demo-list',
              ...rows.map(([label, amount]) =>
                html('li', '', html('span', '', label), html('span', '', `Rp${Math.round((amount / spending) * 100)}`)),
              ),
            ),
          );
        } else {
          const bar = html('i');
          bar.style.width = `${(valueOf(region) / highest) * 100}%`;
          box.append(html('strong', '', rupiah(valueOf(region))), html('div', 'demo-track', bar));
        }

        return box;
      }),
    );

    const [big, small] = regions;
    const summaries: Record<string, string> = {
      total: `${big.name} spent ${times(big.spending, small.spending)} times as much as ${small.name}.`,
      person: `Per person, ${small.name} spent ${times(small.spending / small.people, big.spending / big.people)} times as much as ${big.name}.`,
      hundred: `Of each Rp100, staff pay took Rp${Math.round((big.staff / big.spending) * 100)} in ${big.name} and Rp${Math.round((small.staff / small.spending) * 100)} in ${small.name}.`,
    };
    find(root, '[data-summary]').textContent = summaries[view]!;

    for (const button of pairButtons) {
      button.setAttribute('aria-pressed', String(button.value === pair));
    }

    for (const button of viewButtons) {
      button.setAttribute('aria-pressed', String(button.value === view));
    }
  };

  for (const button of pairButtons) {
    button.addEventListener('click', () => {
      pair = button.value;
      draw();
    });
  }

  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      view = button.value;
      draw();
    });
  }

  draw();
}

// A made-up region. All numbers in billions of rupiah.
const GOOD = { planIncome: 1000, planSpending: 1050, income: 1000, spending: 980, staff: 390, financingIn: 60, financingOut: 10, nextStart: 70 };

const CASES = [
  { label: 'As sent', report: GOOD },
  { label: 'No staff pay', report: { ...GOOD, spending: 590, staff: 0 } },
  { label: 'Everything twice', report: { ...GOOD, income: 2000, spending: 1960, staff: 780, financingIn: 120, financingOut: 20 } },
  { label: 'Spending too low', report: { ...GOOD, spending: 780 } },
  { label: 'Next year is wrong', report: { ...GOOD, nextStart: 140 } },
];

// The checks of src/lib/checks.js in the repository of APBD, without the comparison with other years.
function check({ planIncome, planSpending, income, spending, staff, financingIn, financingOut, nextStart }: typeof GOOD) {
  const left = income - spending + financingIn - financingOut;

  if (staff / spending <= 0.01) {
    return { fits: false, why: 'Every region pays staff, so a part of the report is missing.' };
  }

  if (income / planIncome > 1.5 && spending / planSpending > 1.5) {
    return { fits: false, why: 'Income and spending are both more than 150% of the plan, so it looks counted twice.' };
  }

  const gap = Math.abs(left - nextStart) / spending;

  if (gap <= 0.05) {
    return { fits: true, why: 'The end of this year is the start of the next one.' };
  }

  // The next report can be the wrong one, with its start there twice. Only an exact fit proves that.
  if (Math.abs(left - nextStart / 2) / spending <= 0.001) {
    return { fits: true, why: 'Exactly half of the next start fits, so the mistake is in the next report.' };
  }

  return { fits: false, why: `The gap is ${Math.round(gap * 100)}% of the spending, and more than 5% is too much.` };
}

function checkDemo(root: HTMLElement) {
  const bar = find(root, '[data-cases]');

  const show = (label: string) => {
    const { report } = CASES.find((item) => item.label === label)!;
    const left = report.income - report.spending + report.financingIn - report.financingOut;
    const ofPlan = (actual: number, plan: number) => `${actual.toLocaleString('en')} (${Math.round((actual / plan) * 100)}% of plan)`;

    fillTable(find(root, 'tbody'), [
      ['Income', ofPlan(report.income, report.planIncome)],
      ['Spending', ofPlan(report.spending, report.planSpending)],
      ['of which staff pay', report.staff],
      ['Loans and savings, net', report.financingIn - report.financingOut],
      ['Left at the end of the year', left],
      ['Next year starts with', report.nextStart],
    ]);

    const { fits, why } = check(report);
    find(root, '[data-result]').textContent = fits ? 'It passes.' : 'It does not pass.';
    find(root, '[data-why]').textContent = why;

    for (const button of bar.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.textContent === label));
    }
  };

  bar.append(
    ...CASES.map(({ label }) => {
      const button = html('button', '', label);
      button.type = 'button';
      button.addEventListener('click', () => show(label));

      return button;
    }),
  );
  show(CASES[0]!.label);
}

demo('#demo-compare', compareDemo);
demo('#demo-check', checkDemo);
