import { demo, find, giveUp, html, number } from '../../../src/scripts/vibes/kit';
import points from './points.json';

const pictures = import.meta.glob<string>('./{chicken,face,pig}-*.webp', { query: '?url', import: 'default', eager: true });
const sounds = import.meta.glob<string>('./*.mp3', { query: '?url', import: 'default', eager: true });

function picture(name: string): string {
  const url = pictures[`./${name}.webp`];

  if (!url) {
    throw new Error(`No picture ${name}`);
  }

  return url;
}

const STOPS = [
  { label: '5 Sep, 23:08', filters: 20, lines: 716, about: 'The first evening. A flat drawing that follows your eyes. You can open your mouth as wide as you want, the chicken does not care.', alt: 'A simple flat chicken mask' },
  { label: '6 Sep, 00:00', filters: 20, lines: 828, about: 'Only 52 minutes later. A much better drawing, and now the beak opens.', alt: 'A nicer flat chicken mask with feathers' },
  { label: '6 Sep, 19:10', filters: 21, lines: 5168, about: 'The same day, now in 3D. It turns with your head and the jaw has a real hinge. It also looks like a duck that has seen too much.', alt: 'A small white 3D mask with a long yellow beak and eyes that stare to the sides' },
  { label: '27 Dec', filters: 19, lines: 5732, about: 'A new start, without a chicken. Here is the puppy instead: the fur grows on the skin, and the tongue rolls out.', alt: 'A puppy with real looking fur on the face' },
  { label: '1 Jan', filters: 52, lines: 21330, about: 'The chicken is back, and it is a whole head. Open your mouth and it shoots eggs. Some of them hatch.', alt: 'A complete white chicken head with a red comb' },
];

function chickenDemo(root: HTMLElement) {
  const [closed, open] = [find<HTMLImageElement>(root, '[data-closed]'), find<HTMLImageElement>(root, '[data-open]')];
  const mouth = find<HTMLButtonElement>(root, '[data-mouth]');
  const buttons = STOPS.map(({ label }) => {
    const button = html('button', '', label);
    button.type = 'button';

    return button;
  });

  function showMouth(isOpen: boolean) {
    mouth.setAttribute('aria-pressed', String(isOpen));
    closed.toggleAttribute('data-hidden', isOpen);
    open.toggleAttribute('data-hidden', !isOpen);
  }

  function show(index: number) {
    const stop = STOPS[index]!;
    closed.src = picture(`chicken-${index + 1}-closed`);
    open.src = picture(`chicken-${index + 1}-open`);
    closed.alt = `${stop.alt}, with the mouth closed`;
    open.alt = `${stop.alt}, with the mouth open`;
    find(root, '[data-about]').textContent = stop.about;
    find(root, '[data-filters]').textContent = String(stop.filters);
    find(root, '[data-lines]').textContent = number(stop.lines);
    buttons.forEach((button, at) => button.setAttribute('aria-pressed', String(at === index)));
  }

  find(root, '[data-stops]').append(...buttons);
  buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
  mouth.addEventListener('click', () => showMouth(mouth.getAttribute('aria-pressed') !== 'true'));
  show(0);
}

// The rules of Fart Pig, in the centimeters of the app.
const HEIGHT = 27;
const SPEED = 8.5;
const SPACING = 15;
const GAP = 13;
const STEP = 6;
const GRAVITY = 30;
const FART = 13;
const FART_SECONDS = 0.42;
const FASTEST_FALL = -13;
const PIG_RADIUS = 2.1;
const APPLE_REACH = 3.4;
const DIZZY_SECONDS = 1.3;
/** Shorter than in the app, which plays for 30 seconds. */
const ROUND_SECONDS = 20;
/** So that a very short press also opens the mouth in the picture. */
const SHORTEST_MOUTH_MS = 200;
/** Somebody who still presses when the round ends wants to see the result first. */
const RESULT_MS = 800;
/** The points around the opening between the lips. */
const LIPS = new Set([78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95]);
/** Width and height of the pictures, in centimeters. */
const SIZES = { pig: [7.25, 5.67], crown: [6.1, 5.05], spider: [5.35, 3.47], apple: [2.55, 2.74] } as const;

type Piece = keyof typeof SIZES;
interface Obstacle {
  /** From the pig, like all distances here. */
  x: number;
  gap: number;
  hasTree: boolean;
  hasSpider: boolean;
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const swing = (by: number) => (Math.random() * 2 - 1) * by;

function pigDemo(root: HTMLElement) {
  const field = find(root, '.field');
  const canvas = find<HTMLCanvasElement>(field, 'canvas');
  const faceCanvas = find<HTMLCanvasElement>(root, '.face canvas');
  const openFace = find<HTMLImageElement>(root, '[data-open]');
  const button = find<HTMLButtonElement>(root, '[data-mouth]');
  const hint = find(root, '[data-hint]');
  const withSound = find<HTMLInputElement>(root, '[data-sound]');
  const context = canvas.getContext('2d');
  const faceContext = faceCanvas.getContext('2d');

  if (!context || !faceContext) {
    throw new Error('No canvas');
  }

  const images = Object.fromEntries(
    Object.keys(SIZES).map((name) => {
      const image = new Image();
      image.src = picture(`pig-${name}`);

      return [name, image];
    }),
  ) as Record<Piece, HTMLImageElement>;
  const players = new Map<string, HTMLAudioElement>();

  /** The pointers and keys that are down. */
  const held = new Set<number | string>();
  let mouthUntil = 0;
  let mouth = 0;
  /** False while the pictures load, and just after a round. */
  let isReady = false;
  let isPlaying = false;
  let frame = 0;
  let last = 0;
  let left = ROUND_SECONDS;
  let score = 0;
  /** How far the pig sees to both sides. */
  let ahead = 30;
  let behind = 10;
  let pig = { y: 0, speed: 0, sinceFart: Infinity, dizzy: 0 };
  let obstacles: Obstacle[] = [];
  let apples: { x: number; y: number }[] = [];
  let clouds: { x: number; y: number; age: number; size: number }[] = [];
  let nextX = 0;
  let count = 0;
  let gap = 0;

  function play(name: string) {
    const url = sounds[`./${name}.mp3`];

    if (!withSound.checked || !url) {
      return;
    }

    const player = players.get(name) ?? new Audio(url);
    players.set(name, player);
    player.currentTime = 0;
    // A browser can refuse a sound, and the game goes on without it.
    player.play().catch(() => undefined);
  }

  function fart() {
    pig.sinceFart = 0;
    pig.speed = FART;
    play('fart');

    for (let i = 0; i < 4; i += 1) {
      clouds.push({ x: -3.4 + swing(0.8), y: pig.y - 0.4 + swing(0.8), age: 0, size: 1 + Math.random() });
    }
  }

  function addObstacle() {
    gap = clamp(gap + swing(STEP), -HEIGHT / 2 + GAP * 0.62, HEIGHT / 2 - GAP * 0.6);
    const roll = Math.random();
    const x = nextX;
    nextX += SPACING;
    obstacles.push({ x, gap, hasTree: count === 0 || (count > 1 && roll < 0.75), hasSpider: count === 1 || (count > 1 && roll > 0.4) });
    apples.push({ x, y: gap }, { x: x + SPACING / 2, y: clamp(gap + swing(6), -HEIGHT / 2 + 4, HEIGHT / 2 - 4) });
    count += 1;
  }

  function step(seconds: number) {
    pig.sinceFart += seconds;
    pig.dizzy = Math.max(0, pig.dizzy - seconds);

    if (held.size > 0 && pig.sinceFart >= FART_SECONDS) {
      fart();
    }

    pig.speed = Math.max(FASTEST_FALL, pig.speed - GRAVITY * seconds);
    pig.y += pig.speed * seconds;
    const [floor, ceiling] = [-HEIGHT / 2 + PIG_RADIUS + 0.6, HEIGHT / 2 - PIG_RADIUS - 0.6];

    if (pig.y < floor) {
      pig.y = floor;
      pig.speed = Math.max(pig.speed, 7);
    } else if (pig.y > ceiling) {
      pig.y = ceiling;
      pig.speed = Math.min(0, pig.speed);
    }

    nextX -= SPEED * seconds;

    while (nextX <= ahead + 5) {
      addObstacle();
    }

    for (const thing of [...obstacles, ...apples]) {
      thing.x -= SPEED * seconds;
    }

    obstacles = obstacles.filter(({ x }) => x > -behind - 6);
    const isHit = obstacles.some(
      ({ x, gap: middle, hasTree, hasSpider }) =>
        Math.abs(x) < PIG_RADIUS + 0.9 &&
        ((hasTree && pig.y < middle - GAP / 2 + PIG_RADIUS) || (hasSpider && pig.y > middle + GAP / 2 - PIG_RADIUS)),
    );

    if (isHit && pig.dizzy === 0) {
      pig.dizzy = DIZZY_SECONDS;
      play('oink');
    }

    const uneaten = apples.filter(({ x, y }) => Math.hypot(x, y - pig.y) >= APPLE_REACH);

    if (uneaten.length < apples.length) {
      score += apples.length - uneaten.length;
      find(root, '[data-score]').textContent = String(score);
      play('crunch');
    }

    apples = uneaten.filter(({ x }) => x > -behind - 6);
    clouds = clouds.map((cloud) => ({ ...cloud, x: cloud.x - SPEED * seconds, age: cloud.age + seconds * 1.6 })).filter(({ age }) => age < 1);
  }

  function fit(target: HTMLCanvasElement) {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const [width, height] = [Math.round(target.clientWidth * ratio), Math.round(target.clientHeight * ratio)];

    if (target.width !== width || target.height !== height) {
      target.width = width;
      target.height = height;
    }

    return { width, height };
  }

  function drawField() {
    const { width, height } = fit(canvas);
    const scale = height / HEIGHT;

    if (!context || scale === 0) {
      return;
    }

    behind = width / scale / 4;
    ahead = behind * 3;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, width, height);
    context.setTransform(scale, 0, 0, scale, width / 4, height / 2);

    const put = (piece: Piece, x: number, y: number, turn = 0) => {
      const [wide, high] = SIZES[piece];

      context.save();
      context.translate(x, -y);
      context.rotate(turn);
      context.drawImage(images[piece], -wide / 2, -high / 2, wide, high);
      context.restore();
    };

    for (const { x, gap: middle, hasTree, hasSpider } of obstacles) {
      if (hasTree) {
        const crest = middle - GAP / 2;
        context.fillStyle = '#a5683f';
        context.fillRect(x - 0.75, -crest + 3, 1.5, HEIGHT);
        put('crown', x, crest - SIZES.crown[1] / 2);
      }

      if (hasSpider) {
        const low = middle + GAP / 2;
        context.fillStyle = '#fff';
        context.fillRect(x - 0.06, -HEIGHT / 2, 0.12, HEIGHT / 2 - low - 2);
        put('spider', x, low + SIZES.spider[1] / 2);
      }
    }

    for (const { x, y } of apples) {
      put('apple', x, y);
    }

    for (const { x, y, age, size } of clouds) {
      context.globalAlpha = 0.6 * (1 - age);
      context.fillStyle = '#b6d94c';
      context.beginPath();
      context.arc(x, -y, size * (0.7 + age * 1.6), 0, Math.PI * 2);
      context.fill();
    }

    context.globalAlpha = 1;
    const spin = pig.dizzy > DIZZY_SECONDS - 0.7 ? ((DIZZY_SECONDS - pig.dizzy) / 0.7) * Math.PI * 2 : 0;
    put('pig', 0, pig.y, -clamp(pig.speed * 0.035, -0.5, 0.45) + spin);

    if (isPlaying) {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.fillStyle = '#c8502e';
      context.fillRect(0, 0, (width * left) / ROUND_SECONDS, height * 0.014);
    }
  }

  function drawFace() {
    const { width, height } = fit(faceCanvas);
    openFace.style.visibility = mouth > 0.5 ? 'visible' : 'hidden';

    if (!faceContext) {
      return;
    }

    faceContext.clearRect(0, 0, width, height);
    points.forEach(([x = 0, y = 0, openX = 0, openY = 0], index) => {
      const isLip = LIPS.has(index);
      const radius = (width / 480) * (isLip ? 4 : 1.8);
      faceContext.fillStyle = isLip ? '#ff2f6d' : '#ffffffd9';
      faceContext.beginPath();
      faceContext.arc(((x + (openX - x) * mouth) / 1000) * width, ((y + (openY - y) * mouth) / 1000) * height, radius, 0, Math.PI * 2);
      faceContext.fill();
    });
  }

  function tick(now: number) {
    // `now` can be a little earlier than the press that woke the game.
    const seconds = Math.max(0, now - last) / 1000;
    last = now;
    const isOpen = held.size > 0 || now < mouthUntil;
    mouth = clamp(mouth + (isOpen ? 1 : -1) * seconds * 9, 0, 1);

    if (isPlaying) {
      const steps = Math.ceil(seconds / 0.04);

      for (let i = 0; i < steps; i += 1) {
        step(seconds / steps);
      }

      left -= seconds;

      if (left <= 0) {
        finish();
      }
    }

    drawField();
    drawFace();

    if (isPlaying || isOpen || mouth > 0) {
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
    }
  }

  function wake() {
    if (frame === 0) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function begin() {
    isPlaying = true;
    left = ROUND_SECONDS;
    score = count = gap = 0;
    nextX = ahead + 5;
    obstacles = [];
    apples = [];
    clouds = [];
    pig = { y: 0, speed: 0, sinceFart: Infinity, dizzy: 0 };
    hint.hidden = true;
    find(root, '[data-score]').textContent = '0';
  }

  function finish() {
    isPlaying = false;
    isReady = false;
    obstacles = [];
    apples = [];
    clouds = [];
    pig = { y: 0, speed: 0, sinceFart: Infinity, dizzy: 0 };
    const stars = score >= 12 ? 3 : score >= 6 ? 2 : 1;
    // First visible, then the text: a screen reader only reads what changes in front of it.
    hint.hidden = false;
    hint.textContent = `${'⭐'.repeat(stars)} ${score} ${score === 1 ? 'apple' : 'apples'}.`;
    window.setTimeout(() => {
      isReady = true;
      hint.append(' Press to play again.');
    }, RESULT_MS);
    play('tada');
  }

  /** Opens the mouth. A new round begins only with `mayBegin`. */
  function press(mayBegin: boolean) {
    mouthUntil = performance.now() + SHORTEST_MOUTH_MS;

    if (!isPlaying && isReady && mayBegin) {
      begin();
    }

    if (isPlaying) {
      fart();
    }

    wake();
  }

  /** The pointers that can begin a round when they go up. */
  const starters = new Set<number>();

  for (const target of [button, field]) {
    target.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) {
        return;
      }

      if (!isPlaying && isReady) {
        // Maybe it only scrolls over the game. That is clear when it goes up.
        starters.add(event.pointerId);
      }

      held.add(event.pointerId);
      press(false);
    });
    target.addEventListener('contextmenu', (event) => event.preventDefault());
  }

  window.addEventListener('pointerup', ({ pointerId }) => {
    held.delete(pointerId);

    if (starters.delete(pointerId) && !isPlaying) {
      press(true);
    }
  });
  window.addEventListener('pointercancel', ({ pointerId }) => {
    held.delete(pointerId);
    starters.delete(pointerId);
  });
  // The round waits while the tab is hidden.
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
  });
  window.addEventListener('blur', () => {
    held.clear();
    starters.clear();
  });
  button.addEventListener('blur', () => {
    held.delete(' ');
    held.delete('Enter');
  });
  button.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') {
      return;
    }

    // Without this, the space bar also scrolls.
    event.preventDefault();

    if (!event.repeat) {
      held.add(event.key);
      press(true);
    }
  });
  button.addEventListener('keyup', (event) => {
    held.delete(event.key);

    if (event.key === ' ') {
      // The key has done its work, so it must not click as well.
      event.preventDefault();
    }
  });
  // A screen reader only sends a click, without a pointer or a key.
  button.addEventListener('click', (event) => {
    if (event.detail === 0) {
      press(true);
    }
  });
  withSound.addEventListener('change', () => {
    if (!withSound.checked) {
      players.forEach((player) => player.pause());
    }
  });

  find<HTMLImageElement>(root, '[data-closed]').src = picture('face-closed');
  openFace.src = picture('face-open');
  Promise.all([...Object.values(images), openFace].map((image) => image.decode())).then(
    () => {
      isReady = true;
      hint.textContent = 'Press to fart. Press again and again to fly.';
      new ResizeObserver(() => {
        drawField();
        drawFace();
      }).observe(root);
    },
    () => giveUp(root),
  );
}

demo('#demo-chicken', chickenDemo);
demo('#demo-pig', pigDemo);
