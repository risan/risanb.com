/** The rules of BiayaSekolah for one child with typical fees, without schools by name or a master's. */
const NOW = 2026 * 12 + 11;
const PRICE_YEAR = 2026;
const TOO_SOON_MONTHS = 12;
const SCHOOL_RISE = 1.1;
const UNIVERSITY_RISE = 1.06;

const STAGES = [
  { name: 'playgroup', years: 2 },
  { name: 'kindergarten', years: 2 },
  { name: 'primary school', years: 6 },
  { name: 'junior high', years: 3 },
  { name: 'senior high', years: 3 },
  { name: 'university', years: 4 },
];

export type Kind = 'public' | 'private' | 'premium' | 'international';

/** Entrance fee and regular fee of each stage, in millions of rupiah. University is paid per semester. */
const FEES: Record<Kind, [number, number][]> = {
  public: [[9.5, 0.55], [10.5, 0.6], [0, 0], [0, 0], [0, 0], [0, 6]],
  private: [[9.5, 0.55], [10.5, 0.6], [10, 1.4], [9, 1.5], [7, 2.2], [11.5, 8.5]],
  premium: [[9, 2.9], [9, 2.9], [29, 3.1], [29, 3.6], [29, 4.4], [57, 18.5]],
  international: [[30, 14], [23, 16], [56, 16], [48, 21], [50, 25], [100, 30]],
};

export interface Costs {
  /** Rupiah to pay in each month from now. */
  bills: number[];
  /** Large bills due within a year. They wait outside the pot. */
  soon: number;
  stages: { name: string; from: number; to: number }[];
}

export interface Pot {
  /** What is in the pot after the bills of each month. It ends in the month that it runs out. */
  balances: number[];
  emptyAt: number | null;
  /** What is missing for the bills of that month. */
  short: number;
}

/** The costs of a child born in December, who starts primary school in the July after turning 7. */
export function costsOf(birthYear: number, kind: Kind): Costs {
  // A December child has not reached the age on 1 July of that year, so waits for the next one.
  let start = (birthYear + 7 + 1) * 12 + 6 - 48;
  const bills: number[] = [];
  const stages: Costs['stages'] = [];
  let soon = 0;

  const add = (month: number, amount: number, monthly: boolean) => {
    if (!monthly && month - NOW < TOO_SOON_MONTHS) {
      soon += amount;
    } else {
      bills[month - NOW] = (bills[month - NOW] ?? 0) + amount;
    }
  };

  for (const [index, { name, years }] of STAGES.entries()) {
    const university = name === 'university';
    const rise = university ? UNIVERSITY_RISE : SCHOOL_RISE;
    const [once, fee] = FEES[kind][index]!;
    const every = university ? 6 : 1;
    // Universities start in August.
    start += university ? 1 : 0;
    const end = start + years * 12;
    const priced = (amount: number, month: number) =>
      amount * 1_000_000 * rise ** Math.max(0, Math.floor(month / 12) - PRICE_YEAR);

    if (start >= NOW && once > 0) {
      add(Math.max(NOW, start - (university ? 4 : 8)), priced(once, start), false);
    }

    for (let month = Math.max(start, NOW); month < end; month += 1) {
      const monthOfYear = (month - start) % 12;

      if (monthOfYear % every === 0) {
        add(month, priced(fee, month - monthOfYear), every === 1);
      }
    }

    if (end > NOW) {
      stages.push({ name, from: Math.max(0, start - NOW), to: end - NOW });
    }

    start = end;
  }

  return { bills: Array.from(bills, (bill) => bill ?? 0), soon, stages };
}

/** Saves an amount each month up to `lastSaving` and pays every bill from the same pot. */
export function run(bills: number[], growth: number, monthly: number, lastSaving = Infinity): Pot {
  const perMonth = (1 + growth / 100) ** (1 / 12);
  const balances: number[] = [];
  let balance = 0;

  for (const [month, bill] of bills.entries()) {
    balance += (month <= lastSaving ? monthly : 0) - bill;
    balances.push(balance);

    if (balance < -0.01) {
      return { balances, emptyAt: month, short: -balance };
    }

    balance *= perMonth;
  }

  return { balances, emptyAt: null, short: 0 };
}

/** The smallest amount that pays every bill on time, rounded up to something you can type. */
export function smallestAmount(bills: number[], growth: number): number {
  const perMonth = (1 + growth / 100) ** (1 / 12);
  let worthOfBills = 0;
  let worthOfSaving = 0;
  let needed = 0;

  for (const [month, bill] of bills.entries()) {
    worthOfBills += bill / perMonth ** month;
    worthOfSaving += 1 / perMonth ** month;
    needed = Math.max(needed, worthOfBills / worthOfSaving);
  }

  const step = needed >= 1_000_000 ? 10_000 : 1_000;

  return Math.ceil(needed / step - 1e-9) * step;
}

/** The first month after which you can stop, because the pot already covers the rest. */
export function lastSavingMonth(bills: number[], growth: number, monthly: number): number {
  let low = 0;
  let high = bills.length - 1;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);

    if (run(bills, growth, monthly, middle).emptyAt === null) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }

  return low;
}

export function monthName(monthsFromNow: number): string {
  const month = NOW + monthsFromNow;

  return new Date(Date.UTC(Math.floor(month / 12), month % 12)).toLocaleDateString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
