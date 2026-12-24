import { chart, demo, find, html, number, svg } from '../../../src/scripts/vibes/kit';

interface Line {
  text: string;
  /** What a simple sum would add for this line. */
  naive: number;
}

interface ClaudeLine extends Line {
  id: string;
  output: number;
  other: number;
}

interface CodexLine extends Line {
  total: number;
  last: number;
}

interface Step {
  text: string;
  naive: number;
  counted: number;
  why: string;
}

const claude = (id: string, part: string, output: number, other: number): ClaudeLine => ({
  id,
  output,
  other,
  text: `${id} · ${part}`,
  naive: output + other,
});
const codex = (total: number, last: number): CodexLine => ({
  total,
  last,
  text: `session total ${number(total)}`,
  naive: total,
});

/** One answer is written as several lines with the same ID, and each line repeats the usage. */
const CLAUDE_LOG = [
  claude('msg_01', 'thinking', 9, 20_304),
  claude('msg_01', 'text', 9, 20_304),
  claude('msg_01', 'tool call', 612, 20_304),
  claude('msg_02', 'text', 340, 21_202),
  claude('msg_02', 'tool call', 455, 21_202),
  claude('msg_02', 'copy in a resumed session', 455, 21_202),
];
/** Each line has the total of the whole session so far, and some lines come twice. */
const CODEX_LOG = [codex(14_200, 14_200), codex(14_200, 14_200), codex(31_900, 17_700), codex(31_900, 17_700), codex(52_600, 20_700)];

/** The rule of HistoryLogs.cs and History.cs: one record for each ID, the one with the most output. */
function readClaude(): Step[] {
  const kept = new Map<string, ClaudeLine>();

  return CLAUDE_LOG.map((line) => {
    const before = kept.get(line.id);

    if (before && line.output <= before.output) {
      return { text: line.text, naive: line.naive, counted: 0, why: 'already counted' };
    }

    kept.set(line.id, line);

    return {
      text: line.text,
      naive: line.naive,
      counted: line.naive - (before?.naive ?? 0),
      why: before ? 'same answer, longer now' : 'new answer',
    };
  });
}

/** Also from HistoryLogs.cs: a total that did not change is skipped, otherwise only the last call counts. */
function readCodex(): Step[] {
  let total = 0;

  return CODEX_LOG.map((line) => {
    const isNew = line.total !== total;
    total = line.total;

    return { text: line.text, naive: line.naive, counted: isNew ? line.last : 0, why: isNew ? 'only the new part' : 'same total again' };
  });
}

function logDemo(root: HTMLElement) {
  const LOGS: Record<string, Step[]> = { 'Claude Code': readClaude(), 'Codex CLI': readCodex() };
  const tools = [...root.querySelectorAll<HTMLButtonElement>('[data-tool]')];
  const next = find<HTMLButtonElement>(root, '[data-next]');
  let tool = 'Claude Code';
  let read = 1;

  const steps = () => LOGS[tool] ?? [];
  const sum = (key: 'naive' | 'counted', count: number) => steps().slice(0, count).reduce((total, step) => total + step[key], 0);

  const drawBars = chart(find(root, '.demo-chart'), 92, { left: 0, right: 60, top: 0, bottom: 0 }, (plot, box) => {
    const longest = sum('naive', steps().length);

    [
      { label: 'Add up every line', value: sum('naive', read), color: 'var(--one)' },
      { label: 'AiUsage', value: sum('counted', read), color: 'var(--two)' },
    ].forEach(({ label, value, color }, index) => {
      const y = index * 48;
      const width = Math.max(3, (value / longest) * (box.right - box.left));
      plot.append(
        svg('text', { x: 0, y: y + 11 }, label),
        svg('rect', { x: 0, y: y + 19, width, height: 16, rx: 3, fill: color }),
        svg('text', { x: width + 8, y: y + 31, style: 'fill: var(--ink)' }, number(value)),
      );
    });
  });

  function draw() {
    const done = read === steps().length;
    find(root, '.demo-list').replaceChildren(
      ...steps()
        .slice(0, read)
        .map(({ text, counted, why }) => html('li', '', html('span', '', text), html('span', '', `${why} · +${number(counted)}`))),
    );
    find(root, '[data-result]').textContent = done
      ? `All read. A simple sum is ${(sum('naive', read) / sum('counted', read)).toFixed(1)} times too high.`
      : `${read} of ${steps().length} lines read`;
    next.textContent = done ? 'Start again' : 'Read the next line';

    for (const button of tools) {
      button.setAttribute('aria-pressed', String(button.dataset.tool === tool));
    }

    drawBars();
  }

  next.addEventListener('click', () => {
    read = read === steps().length ? 1 : read + 1;
    draw();
  });

  for (const button of tools) {
    button.addEventListener('click', () => {
      tool = button.dataset.tool ?? tool;
      read = 1;
      draw();
    });
  }

  draw();
}

demo('#demo-log', logDemo);
