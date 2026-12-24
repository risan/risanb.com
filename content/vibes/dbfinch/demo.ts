import { demo, find, html, number } from '../../../src/scripts/vibes/kit';

interface Example {
  name: string;
  engine: 'SQL Server' | 'PostgreSQL' | 'MySQL';
  sql: string;
  runs: boolean;
  why: string;
}

// Each of these is in the tests of src/guard.rs in DBFinch, so the answers are the real ones.
const EXAMPLES: Example[] = [
  { name: 'No semicolon', engine: 'SQL Server', sql: 'SELECT 1 SHUTDOWN', runs: false, why: 'SHUTDOWN starts a second statement here.' },
  { name: 'Delete in a WITH', engine: 'PostgreSQL', sql: 'WITH d AS (DELETE FROM t RETURNING *) SELECT * FROM d', runs: false, why: 'The query inside changes data.' },
  { name: 'A comment that runs', engine: 'MySQL', sql: "SELECT 1 /*! INTO OUTFILE '/tmp/x' */", runs: false, why: 'MySQL runs what is inside /*! … */, so it is not a comment.' },
  { name: 'A function', engine: 'PostgreSQL', sql: "SELECT setval('seq', 1)", runs: false, why: 'setval changes a sequence.' },
  { name: 'A lock', engine: 'MySQL', sql: 'SELECT * FROM t LOCK IN SHARE MODE', runs: false, why: 'It locks the rows, so others have to wait.' },
  { name: 'A new table', engine: 'SQL Server', sql: 'SELECT * INTO new_table FROM t', runs: false, why: 'SELECT … INTO creates a table.' },
  { name: 'Only text', engine: 'SQL Server', sql: "SELECT a FROM t WHERE b = 'DELETE FROM t'", runs: true, why: 'The DELETE is only a text value.' },
  { name: 'A strange name', engine: 'SQL Server', sql: 'SELECT [delete], a AS [commit] FROM t', runs: true, why: 'In brackets, these words are only names of columns.' },
  { name: 'A query with WITH', engine: 'PostgreSQL', sql: 'WITH x AS (SELECT 1 AS a) SELECT a FROM x', runs: true, why: 'It only reads.' },
];
const READS = ['SELECT', 'WITH', 'SHOW', 'EXPLAIN'];

function guardDemo(root: HTMLElement) {
  const bar = find(root, '[data-examples]');

  const show = ({ name, engine, sql, runs, why }: Example) => {
    const first = sql.split(' ')[0] ?? '';
    find(root, '[data-engine]').textContent = engine;
    find(root, '[data-sql]').textContent = sql;
    find(root, '[data-simple]').textContent = READS.includes(first) ? 'Runs' : 'Refused';
    find(root, '[data-guard]').textContent = runs ? 'Runs' : 'Refused';
    find(root, '[data-reason]').textContent = why;

    for (const button of bar.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.textContent === name));
    }
  };

  bar.append(
    ...EXAMPLES.map((example) => {
      const button = html('button', '', example.name);
      button.type = 'button';
      button.addEventListener('click', () => show(example));

      return button;
    }),
  );
  show(EXAMPLES[0]!);
}

function gridDemo(root: HTMLElement) {
  const ROWS = 50_000;
  const ROW_HEIGHT = 26;
  const NAMES = ['Maya Moreau', 'Kenji Haddad', 'Aiko Novak', 'Jonas Ferreira', 'Freya Varga', 'Noor Okafor', 'Mateo Keller'];
  const view = find(root, '[data-view]');
  const content = find(root, '[data-content]');
  content.style.height = `${ROWS * ROW_HEIGHT}px`;

  const draw = () => {
    const first = Math.max(0, Math.floor(view.scrollTop / ROW_HEIGHT));
    const last = Math.min(ROWS, Math.ceil((view.scrollTop + view.clientHeight) / ROW_HEIGHT));

    content.replaceChildren(
      ...Array.from({ length: last - first }, (_, offset) => {
        const row = first + offset;
        const line = html('div', '', html('span', '', number(row + 1)), html('span', '', NAMES[row % NAMES.length] ?? ''), html('span', '', (((row * 7919) % 200_000) / 100).toFixed(2)));
        line.style.top = `${row * ROW_HEIGHT}px`;

        return line;
      }),
    );
    find(root, '[data-drawn]').textContent = `${last - first} rows`;
    find(root, '[data-range]').textContent = `${number(first + 1)} to ${number(last)}`;
  };

  find(root, '[data-top]').addEventListener('click', () => view.scrollTo(0, 0));
  find(root, '[data-end]').addEventListener('click', () => view.scrollTo(0, view.scrollHeight));
  view.addEventListener('scroll', draw, { passive: true });
  new ResizeObserver(draw).observe(view);
}

demo('#demo-guard', guardDemo);
demo('#demo-grid', gridDemo);
