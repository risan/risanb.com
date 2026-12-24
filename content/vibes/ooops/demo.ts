import { demo, find, html } from '../../../src/scripts/vibes/kit';

// The output of `esbuild recipe.ts --minify --format=esm --sourcemap=external --sources-content=false`.
const SOURCE = `type Ingredient = { name: string; quantity: number };

export function scaleIngredient(item: Ingredient, servings: number) {
  const quantity = item.quantity * servings;

  return \`\${quantity} \${item.name}\`;
}

export function shoppingList(items: Ingredient[], servings: number) {
  return items.map((item) => scaleIngredient(item, servings));
}`;
// Without the `export{…}` at the end of the file, which has no place in the source map.
const MINIFIED =
  'function r(n,t){return`${n.quantity*t} ${n.name}`}function i(n,t){return n.map(e=>r(e,t))}';
const MAPPINGS =
  'AAEO,SAASA,EAAgBC,EAAkBC,EAAkB,CAGlE,MAAO,GAFUD,EAAK,SAAWC,CAEf,IAAID,EAAK,IAAI,EACjC,CAEO,SAASE,EAAaC,EAAqBF,EAAkB,CAClE,OAAOE,EAAM,IAAKH,GAASD,EAAgBC,EAAMC,CAAQ,CAAC,CAC5D';

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** Base64 VLQ: 5 bits per character, the sixth says that more follow, and the lowest bit of the number is its sign. */
function decode(text: string): number[] {
  const numbers: number[] = [];
  let value = 0;
  let shift = 0;

  for (const character of text) {
    const digit = BASE64.indexOf(character);
    value += (digit & 31) << shift;
    shift += 5;

    if ((digit & 32) === 0) {
      numbers.push(value & 1 ? -(value >> 1) : value >> 1);
      value = 0;
      shift = 0;
    }
  }

  return numbers;
}

interface Segment {
  text: string;
  start: number;
  line: number;
  column: number;
}

/** Each segment only holds the distance to the one before it. The minified code is one line, so there is no ";". */
function segments(): Segment[] {
  let start = 0;
  let line = 0;
  let column = 0;

  return MAPPINGS.split(',').map((text) => {
    const [moved = 0, , lines = 0, columns = 0] = decode(text);
    start += moved;
    line += lines;
    column += columns;

    return { text, start, line, column };
  });
}

function mapDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input[type="range"]');
  const own = find<HTMLInputElement>(root, 'input[type="checkbox"]');
  const code = find(root, '[data-minified]');
  const map = find(root, '[data-map]');
  const source = find(root, '[data-source]');
  const all = segments();

  const draw = () => {
    const at = Number(input.value);
    const index = Math.max(0, all.findLastIndex(({ start }) => start <= at));
    const segment = all[index];

    if (!segment) {
      return;
    }

    const position = `recipe.ts:${segment.line + 1}:${segment.column + 1}`;
    code.replaceChildren(MINIFIED.slice(0, at), html('mark', '', MINIFIED.charAt(at)), MINIFIED.slice(at + 1));
    map.replaceChildren(
      all.slice(0, index).map(({ text }) => `${text},`).join(''),
      html('mark', '', segment.text),
      all.slice(index + 1).map(({ text }) => `,${text}`).join(''),
    );
    find(root, '[data-before]').textContent = `app.js:1:${at + 1}`;
    find(root, '[data-after]').textContent = position;
    input.setAttribute('aria-valuetext', `app.js:1:${at + 1} is ${position}`);

    if (own.checked) {
      const lines = SOURCE.split('\n');
      const line = lines[segment.line] ?? '';
      source.replaceChildren(
        [...lines.slice(0, segment.line), line.slice(0, segment.column)].join('\n'),
        html('mark', '', line.slice(segment.column).match(/^(\w+|.)/)?.[0] ?? ' '),
        [line.slice(segment.column).replace(/^(\w+|.)/, ''), ...lines.slice(segment.line + 1)].join('\n'),
      );
    } else {
      source.textContent = 'Ooops! never gets this part.';
    }
  };

  // A click in the minified code moves the slider there.
  code.addEventListener('click', (event) => {
    const caret = document.caretPositionFromPoint?.(event.clientX, event.clientY);

    if (!caret || !code.contains(caret.offsetNode)) {
      return;
    }

    const before = document.createRange();
    before.setStart(code, 0);
    before.setEnd(caret.offsetNode, caret.offset);
    // The caret goes to the nearest gap, so on the right half of a character it is already behind it.
    const isBehind = event.clientX < (caret.getClientRect()?.left ?? 0);
    input.value = String(before.toString().length - (isBehind ? 1 : 0));
    draw();
  });
  input.max = String(MINIFIED.length - 1);
  input.value = String(MINIFIED.indexOf('quantity'));
  input.addEventListener('input', draw);
  own.addEventListener('change', draw);
  draw();
}

demo('#demo-map', mapDemo);
