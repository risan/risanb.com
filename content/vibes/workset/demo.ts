import { find, html, number } from '../../../src/scripts/vibes/kit';
import burpee1 from './burpee-1.webp';
import burpee2 from './burpee-2.webp';
import burpee3 from './burpee-3.webp';
import burpee4 from './burpee-4.webp';
import burpee5 from './burpee-5.webp';
import burpee6 from './burpee-6.webp';

/** How many of the 1,313 exercises in Workset need exactly this gear. */
const COMBINATIONS: [gear: string, count: number][] = [
  ['none', 183],
  ['cable', 157],
  ['dumbbell', 144],
  ['dumbbell+bench', 102],
  ['barbell', 95],
  ['machine', 94],
  ['household', 68],
  ['band', 51],
  ['dumbbell+household', 47],
  ['smith', 47],
  ['barbell+bench', 43],
  ['pullup-bar', 39],
  ['kettlebell', 39],
  ['stability-ball', 30],
  ['dip-bars', 23],
  ['barbell+household', 16],
  ['other', 14],
  ['plate', 14],
  ['partner', 12],
  ['medicine-ball', 11],
  ['band+household', 10],
  ['ez-bar', 10],
  ['roller', 10],
  ['ez-bar+bench', 9],
  ['plate+household', 7],
  ['bench', 6],
  ['treadmill', 4],
  ['plate+pullup-bar', 4],
  ['plate+stability-ball', 4],
  ['plate+dip-bars', 4],
  ['ez-bar+household', 3],
  ['partner+pullup-bar', 2],
  ['kettlebell+household', 2],
  ['partner+stability-ball', 1],
  ['band+bench', 1],
  ['pullup-bar+household', 1],
  ['jump-rope', 1],
  ['medicine-ball+bench', 1],
  ['plate+bench', 1],
  ['partner+household', 1],
  ['pullup-bar+dumbbell', 1],
  ['medicine-ball+stability-ball', 1],
];

const GEAR: [id: string, name: string][] = [
  ['none', 'No equipment'],
  ['household', 'Household items'],
  ['dumbbell', 'Dumbbells'],
  ['barbell', 'Barbell'],
  ['bench', 'Bench'],
  ['plate', 'Weight plate'],
  ['pullup-bar', 'Pull-up bar'],
  ['kettlebell', 'Kettlebell'],
  ['band', 'Resistance band'],
  ['stability-ball', 'Exercise ball'],
];

function gearDemo(root: HTMLElement) {
  const buttons = find(root, '.demo-bar');
  const list = find(root, '[data-more]');
  const selected = new Set(['none', 'dumbbell']);

  /** The rule of the site: an exercise shows up when you have everything that it needs. */
  const possible = (gear: Set<string>) =>
    COMBINATIONS.reduce((sum, [needs, count]) => sum + (needs.split('+').every((id) => gear.has(id)) ? count : 0), 0);

  const draw = () => {
    const total = possible(selected);
    const rows = GEAR.filter(([id]) => !selected.has(id))
      .map(([id, name]) => ({ name, more: possible(new Set([...selected, id])) - total }))
      .sort((a, b) => b.more - a.more);
    const most = Math.max(1, ...rows.map(({ more }) => more));

    find(root, '[data-total]').textContent = number(total);
    find(root, '[data-heading]').textContent = rows.length > 0 ? 'One more thing would add:' : 'You have everything on this list.';

    for (const button of buttons.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(selected.has(button.value)));
    }

    list.replaceChildren(
      ...rows.map(({ name, more }) => {
        const bar = html('span', '');
        bar.style.cssText = `display: block; height: 14px; width: ${(more / most) * 78}%; min-width: 2px; border-radius: 0 3px 3px 0; background: var(--one)`;
        const line = html('span', '', bar, `+${number(more)}`);
        line.style.cssText = 'display: flex; align-items: center; gap: 8px';

        const row = html('div', '', html('span', '', name), line);
        row.style.cssText = 'display: grid; grid-template-columns: 9em 1fr; gap: 10px; align-items: center; font-size: 14px';

        return row;
      }),
    );
  };

  buttons.append(
    ...GEAR.map(([id, name]) => {
      const button = html('button', '', name) as HTMLButtonElement;
      button.type = 'button';
      button.value = id;
      button.addEventListener('click', () => {
        if (!selected.delete(id)) {
          selected.add(id);
        }

        draw();
      });

      return button;
    }),
  );
  draw();
}

function framesDemo(root: HTMLElement) {
  const frames = [burpee1, burpee2, burpee3, burpee4, burpee5, burpee6];
  const names = ['stand', 'squat', 'kick back', 'push-up', 'squat again', 'jump'];
  const stage = find(root, '[data-stage]');
  const step = find<HTMLInputElement>(root, 'input');
  const play = find<HTMLButtonElement>(root, '[data-play]');
  const modes = [...root.querySelectorAll<HTMLButtonElement>('button[value]')];
  let shown = [0, 5];
  let timer = 0;

  const images = frames.map((frame, index) => {
    const image = new Image(frame.width, frame.height);
    image.src = frame.src;
    image.alt = '';
    image.style.cssText = `position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; border: 0; transition: opacity .5s; opacity: ${index === 0 ? 1 : 0}`;

    return image;
  });
  stage.append(...images);

  const draw = () => {
    const position = Number(step.value) - 1;
    const current = shown[position]!;

    for (const [index, image] of images.entries()) {
      image.style.opacity = index === current ? '1' : '0';
    }

    const text = `Picture ${position + 1} of ${shown.length}: ${names[current]}`;
    stage.setAttribute('aria-label', `A burpee. ${text}`);
    step.setAttribute('aria-valuetext', text);
    find(root, '[data-step]').textContent = text;
    play.textContent = timer ? 'Pause' : 'Play';

    for (const button of modes) {
      button.setAttribute('aria-pressed', String(Number(button.value) === shown.length));
    }
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  const start = () => {
    timer = window.setInterval(() => {
      step.value = String((Number(step.value) % shown.length) + 1);
      draw();
    }, 1200);
  };

  play.addEventListener('click', () => {
    if (timer) {
      stop();
    } else {
      start();
    }

    draw();
  });
  step.addEventListener('input', () => {
    stop();
    draw();
  });

  for (const button of modes) {
    button.addEventListener('click', () => {
      shown = button.value === '2' ? [0, 5] : [0, 1, 2, 3, 4, 5];
      step.max = String(shown.length);
      step.value = '1';
      draw();
    });
  }

  draw();
}

gearDemo(find(document, '#demo-gear'));
framesDemo(find(document, '#demo-frames'));
