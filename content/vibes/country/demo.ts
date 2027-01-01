import { demo, find } from '../../../src/scripts/vibes/kit';
import FLAGS from './flags.json';

const NAMES: Record<string, string> = FLAGS;
const IMAGES = 'https://cdn.jsdelivr.net/npm/country-flag-emoji-json@3.0.0/dist/images';
// The regional indicator A. The others follow it in the order of the alphabet.
const FIRST = 0x1f1e6;

function lettersDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input');
  const image = find<HTMLImageElement>(root, 'img');

  const draw = () => {
    const code = input.value.replaceAll(/[^a-zA-Z]/g, '').toUpperCase();
    const points = [...code].map((letter) => FIRST + letter.charCodeAt(0) - 65);
    const name = code.length === 2 ? NAMES[code] : undefined;

    find(root, '[data-emoji]').textContent = String.fromCodePoint(...points);
    find(root, '[data-points]').textContent = points.map((point) => `U+${point.toString(16).toUpperCase()}`).join(' + ');
    image.hidden = !name;

    if (name) {
      image.src = `${IMAGES}/${code}.svg`;
      image.alt = `The flag of ${name}`;
    }

    const missing = code.length === 2 ? `No flag has the code ${code}.` : 'Type two letters from A to Z.';
    find(root, '[data-name]').textContent = name ? `${code} is the flag of ${name}.` : missing;
  };

  for (const button of root.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      input.value = button.textContent ?? '';
      draw();
    });
  }

  input.addEventListener('input', draw);
  draw();
}

function countDemo(root: HTMLElement) {
  const boxes = [...root.querySelectorAll('input')];

  const draw = () => {
    const total = boxes.reduce((sum, box) => sum + (box.checked ? Number(box.value) : 0), 0);
    find(root, '[data-total]').textContent = String(total);
    const notes: Record<number, string> = { 250: 'the countries and territories of the site', 262: 'every flag emoji' };
    find(root, '[data-note]').textContent = notes[total] ?? '';
  };

  for (const box of boxes) {
    box.addEventListener('change', draw);
  }

  draw();
}

demo('#demo-letters', lettersDemo);
demo('#demo-count', countDemo);
