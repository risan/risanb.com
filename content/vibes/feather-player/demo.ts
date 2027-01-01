import { chart, demo, find, number, svg } from '../../../src/scripts/vibes/kit';

// HELD_PICTURES in native/media.c of Feather Player.
const HELD = 6;
const PER_SECOND = 24;
const SONG_BYTES = 8_000_000;

const megabytes = (bytes: number) => `${bytes < 100_000_000 ? (bytes / 1_000_000).toFixed(1) : number(bytes / 1_000_000)} MB`;

interface Bar {
  label: string;
  bytes: number;
  color: string;
}

function bars(root: HTMLElement, values: () => Bar[], longest: () => number) {
  return chart(find(root, '.demo-chart'), values().length * 46 + 4, { left: 0, right: 70, top: 4, bottom: 0 }, (plot, box) => {
    values().forEach(({ label, bytes, color }, index) => {
      const y = box.top + index * 46;
      const width = Math.max(3, (bytes / longest()) * (box.right - box.left));
      plot.append(
        svg('text', { x: 0, y: y + 11 }, label),
        svg('rect', { x: 0, y: y + 18, width, height: 16, rx: 3, fill: color }),
        svg('text', { x: width + 8, y: y + 30, style: 'fill: var(--ink)' }, megabytes(bytes)),
      );
    });
  });
}

function press(buttons: NodeListOf<HTMLButtonElement>, chosen: HTMLButtonElement) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === chosen));
  }
}

function pictureDemo(root: HTMLElement) {
  const sizes = root.querySelectorAll<HTMLButtonElement>('button[data-width]');
  const formats = root.querySelectorAll<HTMLButtonElement>('button[data-bytes]');
  let size = sizes[1]!;
  let format = formats[0]!;
  const one = () => Number(size.dataset.width) * Number(size.dataset.height) * Number(format.dataset.bytes);

  const draw = bars(
    root,
    () => [
      { label: 'One picture', bytes: one(), color: 'var(--two)' },
      { label: `${HELD} pictures`, bytes: one() * HELD, color: 'var(--two)' },
      { label: 'All of Feather with a song', bytes: SONG_BYTES, color: 'var(--one)' },
    ],
    // The largest that can be picked, so that the bars can be compared between the choices.
    () => 3840 * 2160 * 4 * HELD,
  );

  const update = () => {
    press(sizes, size);
    press(formats, format);
    find(root, '[data-result]').textContent =
      `One picture is ${megabytes(one())}, and ${HELD} are ${megabytes(one() * HELD)}. All of Feather with a song is ${megabytes(SONG_BYTES)}. One second of a film, ${PER_SECOND} pictures, would be ${megabytes(one() * PER_SECOND)}.`;
    draw();
  };

  for (const button of sizes) {
    button.addEventListener('click', () => {
      size = button;
      update();
    });
  }

  for (const button of formats) {
    button.addEventListener('click', () => {
      format = button;
      update();
    });
  }

  update();
}

// Measured on 2026-12-26 and noted in .works/player/progress.md of Feather Player, in MB.
const STATES = [
  { name: 'An empty window', before: 15.2, after: 4.4 },
  { name: 'An MP3', before: 18.6, after: 7.9 },
  { name: 'A song after a film', before: 29.5, after: 10.5 },
];

function driverDemo(root: HTMLElement) {
  const buttons = root.querySelectorAll('button');
  let state = STATES[1]!;

  const draw = bars(
    root,
    () => [
      { label: 'With the graphics driver', bytes: state.before * 1_000_000, color: 'var(--one)' },
      { label: 'Without it', bytes: state.after * 1_000_000, color: 'var(--two)' },
    ],
    () => Math.max(...STATES.map(({ before }) => before)) * 1_000_000,
  );

  const show = (button: HTMLButtonElement) => {
    state = STATES[Number(button.value)]!;
    press(buttons, button);
    find(root, '[data-result]').textContent = `${state.name}: ${state.before} MB before, ${state.after} MB after.`;
    draw();
  };

  for (const button of buttons) {
    button.addEventListener('click', () => show(button));
  }

  show(buttons[1]!);
}

demo('#demo-picture', pictureDemo);
demo('#demo-driver', driverDemo);
