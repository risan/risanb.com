import { find, html, number } from '../../../src/scripts/vibes/kit';

type Engine = 'SQL Server' | 'PostgreSQL' | 'MySQL';

// The word lists of src/guard.rs in DBFinch.
const DENIED_KEYWORDS = ['INTO', 'ANALYZE', 'UPDLOCK', 'XLOCK', 'TABLOCKX', 'HOLDLOCK'];
const TSQL_STATEMENT_WORDS =
  'ALTER BACKUP BEGIN BULK CHECKPOINT COMMIT CREATE DBCC DECLARE DELETE DENY DROP EXEC EXECUTE GRANT INSERT KILL RECONFIGURE RESTORE REVERT REVOKE ROLLBACK SAVE SETUSER SHUTDOWN TRUNCATE UPDATE UPDATETEXT WAITFOR WRITETEXT'.split(' ');
const DENIED_FUNCTIONS =
  'OPENROWSET OPENQUERY OPENDATASOURCE NEXTVAL SETVAL PG_TERMINATE_BACKEND PG_CANCEL_BACKEND PG_RELOAD_CONF PG_ROTATE_LOGFILE PG_LOGICAL_EMIT_MESSAGE PG_CREATE_RESTORE_POINT PG_SWITCH_WAL SET_CONFIG LOWRITE DBLINK GET_LOCK RELEASE_LOCK RELEASE_ALL_LOCKS LOAD_FILE'.split(' ');
const DENIED_FUNCTION_PREFIXES = ['LO_', 'DBLINK_', 'PG_ADVISORY_', 'PG_TRY_ADVISORY_'];
const READS = ['SELECT', 'WITH', 'SHOW', 'EXPLAIN'];
const CHANGES = ['INSERT', 'UPDATE', 'DELETE', 'MERGE'];

interface Token {
  text: string;
  word: string;
  quoted: boolean;
}

/** Text values and comments are not SQL, so they are left out here. */
function tokenize(sql: string): Token[] {
  const pattern = /--.*|\/\*[\s\S]*?\*\/|'(?:[^']|'')*'|"([^"]*)"|\[([^\]]*)\]|`([^`]*)`|([A-Za-z_][\w$]*)|(\S)/g;

  return Array.from(sql.matchAll(pattern)).flatMap(([text, double, bracket, back, word, other]) => {
    const name = double ?? bracket ?? back;

    if (name === undefined && word === undefined && other === undefined) {
      return text.startsWith("'") ? [{ text, word: '', quoted: true }] : [];
    }

    return [{ text, word: (name ?? word ?? '').toUpperCase(), quoted: name !== undefined }];
  });
}

/** Why the statement is refused, or null. The first check stands in for the real parser of DBFinch. */
function refusal(engine: Engine, sql: string): string | null {
  if (engine === 'MySQL' && /\/\*M?!/.test(sql)) {
    return 'MySQL runs what is inside /*! … */, so it is not a comment.';
  }

  const tokens = tokenize(sql);

  if (tokens.length === 0) {
    return 'Nothing to run.';
  }

  for (const [index, { text, word, quoted }] of tokens.entries()) {
    const before = tokens[index - 1];
    const next = tokens[index + 1];
    const starts = index === 0 || before?.text === ';';

    if (starts && text !== ';' && (quoted || !READS.includes(word))) {
      return `A statement cannot start with ${text}.`;
    }

    if (!quoted && before?.text === '(' && CHANGES.includes(word)) {
      return `${word} inside a query changes data.`;
    }

    if (!quoted && word === 'FOR' && ['UPDATE', 'SHARE'].includes(next?.word ?? '')) {
      return 'It locks the rows that it reads.';
    }

    if (!quoted && (DENIED_KEYWORDS.includes(word) || (engine === 'SQL Server' && TSQL_STATEMENT_WORDS.includes(word)))) {
      return `${word} is not allowed here.`;
    }

    if (DENIED_FUNCTIONS.includes(word) || (next?.text === '(' && DENIED_FUNCTION_PREFIXES.some((prefix) => word.startsWith(prefix)))) {
      return `${word} does more than read.`;
    }
  }

  return null;
}

function guardDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input');
  const engine = find<HTMLSelectElement>(root, 'select');

  const draw = () => {
    const reason = refusal(engine.value as Engine, input.value);
    const first = input.value.trim().split(/\s+/)[0]?.toUpperCase() ?? '';
    find(root, '[data-simple]').textContent = READS.includes(first) ? 'Runs' : 'Refused';
    find(root, '[data-guard]').textContent = reason === null ? 'Runs' : 'Refused';
    find(root, '[data-reason]').textContent = reason ?? 'It only reads.';
  };

  for (const button of root.querySelectorAll<HTMLButtonElement>('button')) {
    button.addEventListener('click', () => {
      input.value = button.dataset.sql ?? '';
      engine.value = button.dataset.engine ?? engine.value;
      draw();
    });
  }

  input.addEventListener('input', draw);
  engine.addEventListener('change', draw);
  draw();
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

guardDemo(find(document, '#demo-guard'));
gridDemo(find(document, '#demo-grid'));
