import { chart, fillTable, find, svg, tooltip } from '../../../src/scripts/vibes/kit';
import { costsOf, lastSavingMonth, monthName, run, smallestAmount, type Kind } from './plan';

const root = find(document, '#demo-pot');
const age = find<HTMLInputElement>(root, '[data-age]');
const growth = find<HTMLInputElement>(root, '[data-growth]');
const saving = find<HTMLInputElement>(root, '[data-saving]');
const reset = find<HTMLButtonElement>(root, '[data-reset]');
const kinds = [...root.querySelectorAll<HTMLButtonElement>('button[value]')];
const holder = find(root, '.demo-chart');
const tip = tooltip(holder);

const rupiah = (amount: number) => `Rp ${Math.round(amount).toLocaleString('en')}`;
const millions = (amount: number) => (amount / 1_000_000).toLocaleString('en', { maximumFractionDigits: 1 });

let kind: Kind = 'private';
let costs = costsOf(2024, kind);

const smallest = () => smallestAmount(costs.bills, Number(growth.value));

/** Starts a new plan at its answer. The slider goes from nothing to twice that amount. */
const startAtAnswer = () => {
  const answer = smallest();
  const step = answer >= 1_000_000 ? 10_000 : 1_000;
  saving.step = String(step);
  saving.max = String(answer * 2);
  saving.value = String(answer);
};

const draw = chart(holder, 280, { left: 46, right: 14, top: 26, bottom: 30 }, (plot, box) => {
  const rate = Number(growth.value);
  const monthly = Number(saving.value);
  const { bills, soon, stages } = costs;
  const enough = run(bills, rate, monthly).emptyAt === null;
  const stop = enough ? lastSavingMonth(bills, rate, monthly) : Infinity;
  const { balances, emptyAt } = run(bills, rate, monthly, stop);
  const lastMonth = bills.length - 1;
  const highest = Math.max(1_000_000, ...balances);
  const magnitude = 10 ** Math.floor(Math.log10(highest));
  const step = [0.2, 0.5, 1, 2].map((part) => part * magnitude).find((value) => highest / value <= 5)!;
  const top = Math.ceil(highest / step) * step;
  const x = (month: number) => box.left + (month / lastMonth) * (box.right - box.left);
  const y = (amount: number) => box.bottom - (Math.max(0, amount) / top) * (box.bottom - box.top);
  const stageAt = (month: number) => stages.find(({ from, to }) => from <= month && month < to)?.name;

  plot.append(svg('text', { x: 0, y: 12 }, 'In the pot, millions of rupiah'));

  for (let value = 0; value <= top; value += step) {
    plot.append(
      svg('line', { x1: box.left, x2: box.right, y1: y(value), y2: y(value), stroke: 'var(--rule)' }),
      svg('text', { x: box.left - 8, y: y(value) + 4, 'text-anchor': 'end' }, millions(value)),
    );
  }

  // January of every fourth year. Month 0 is December 2026.
  for (let month = 1; month <= lastMonth; month += 48) {
    plot.append(svg('text', { x: x(month), y: box.bottom + 20, 'text-anchor': 'middle' }, String(2027 + (month - 1) / 12)));
  }

  plot.append(
    svg('path', {
      d: `M${balances.map((amount, month) => `${x(month)} ${y(amount)}`).join('L')}`,
      fill: 'none',
      stroke: 'var(--one)',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
  );

  const mark = (month: number, color: string, text: string) => {
    const at = x(month);
    const side = at > (box.left + box.right) / 2 ? -1 : 1;
    // The label sits above the part of the line that it covers.
    const covered = balances.filter((_, index) => Math.abs(x(index) - at) < text.length * 7 + 14 && (x(index) - at) * side >= 0);
    const height = Math.max(box.top + 8, y(Math.max(...covered)) - 12);
    plot.append(
      svg('circle', { cx: at, cy: y(balances[month]!), r: 5, fill: color, stroke: 'var(--paper)', 'stroke-width': 2 }),
      svg('text', { x: at + side * 8, y: height, 'text-anchor': side < 0 ? 'end' : 'start', style: 'fill: var(--ink); paint-order: stroke; stroke: var(--paper); stroke-width: 4px' }, text),
    );
  };

  if (emptyAt === null) {
    mark(stop, 'var(--one)', 'You can stop saving');
  } else {
    mark(emptyAt, 'var(--two)', 'Empty');
  }

  find(root, '[data-age-value]').textContent = age.value === '0' ? 'just born' : age.value;
  find(root, '[data-growth-value]').textContent = `${rate}%`;
  find(root, '[data-saving-value]').textContent = rupiah(monthly);
  saving.setAttribute('aria-valuetext', `${rupiah(monthly)} a month`);
  growth.setAttribute('aria-valuetext', `${rate} percent a year`);
  find(root, '[data-result]').textContent =
    emptyAt === null
      ? monthly === smallest()
        ? `Every bill is paid, and you can stop in ${monthName(stop)}.`
        : `Every bill is paid, but less is also enough. You can stop in ${monthName(stop)}.`
      : `The pot is empty in ${monthName(emptyAt)}, ${stageAt(emptyAt) ? `during ${stageAt(emptyAt)}` : 'before school even starts'}.`;
  find(root, '[data-soon]').textContent =
    soon > 0 ? `Also have ${rupiah(soon)} ready, for an entrance fee that is due within a year.` : '';

  for (const button of kinds) {
    button.setAttribute('aria-pressed', String(button.value === kind));
  }

  const rows: string[][] = [];

  for (let from = 0; from < balances.length; from = from === 0 ? 1 : from + 12) {
    const to = Math.min(balances.length, from === 0 ? 1 : from + 12);
    const paid = bills.slice(from, to).reduce((sum, bill) => sum + bill, 0);
    const saved = Math.max(0, Math.min(to, stop + 1) - from) * monthly;
    rows.push([String(from === 0 ? 2026 : 2027 + (from - 1) / 12), millions(saved), millions(paid), millions(Math.max(0, balances[to - 1]!))]);
  }

  fillTable(find<HTMLTableSectionElement>(root, 'tbody'), rows);

  holder.onpointermove = (event) => {
    const position = event.clientX - holder.getBoundingClientRect().left;
    const month = Math.round(((position - box.left) / (box.right - box.left)) * lastMonth);

    if (month < 0 || month >= balances.length) {
      tip.hide();

      return;
    }

    tip.show(x(month), monthName(month), [
      { color: 'var(--one)', value: rupiah(Math.max(0, balances[month]!)), label: 'in the pot' },
      { value: rupiah(bills[month]!), label: `paid, ${stageAt(month) ?? 'not at school yet'}` },
    ]);
  };
});

holder.addEventListener('pointerleave', tip.hide);

const change = () => {
  costs = costsOf(2026 - Number(age.value), kind);
  startAtAnswer();
  draw();
};

age.addEventListener('input', change);
growth.addEventListener('input', draw);
saving.addEventListener('input', draw);
reset.addEventListener('click', () => {
  startAtAnswer();
  draw();
});

for (const button of kinds) {
  button.addEventListener('click', () => {
    kind = button.value as Kind;
    change();
  });
}

startAtAnswer();
draw();
