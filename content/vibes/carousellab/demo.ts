import { demo, find, html, svg } from '../../../src/scripts/vibes/kit';
import cove from './cove.webp?url';

const SHAPES = [
  { name: 'tall', ratio: 2 / 3 },
  { name: 'square', ratio: 1 },
  { name: 'wide', ratio: 3 / 2 },
];
/** Two slides of 4:5, as a drawing of 8 by 5. A frame is x, y, width and height. */
const LAYOUTS: { name: string; frames: [number, number, number, number][] }[] = [
  { name: 'One big, two small', frames: [[0, 0, 4, 5], [4, 0, 4, 2.5], [4, 2.5, 4, 2.5]] },
  { name: 'Two small, one big', frames: [[0, 0, 4, 2.5], [0, 2.5, 4, 2.5], [4, 0, 4, 5]] },
  { name: 'Three columns', frames: [[0, 0, 8 / 3, 5], [8 / 3, 0, 8 / 3, 5], [16 / 3, 0, 8 / 3, 5]] },
  { name: 'Over the edge', frames: [[0, 0, 16 / 3, 5], [16 / 3, 0, 8 / 3, 2.5], [16 / 3, 2.5, 8 / 3, 2.5]] },
];
const COLORS = ['var(--one)', 'var(--two)', 'var(--three)'];

demo('#demo-layout', (root) => {
  const shapes = [0, 2, 2];
  const holder = find(root, '.layouts');
  const buttons = shapes.map((_, photo) => {
    const button = html('button');
    button.type = 'button';
    button.addEventListener('click', () => {
      shapes[photo] = (shapes[photo]! + 1) % SHAPES.length;
      draw();
    });

    return button;
  });
  find(root, '[data-photos]').append(...buttons);

  const draw = () => {
    buttons.forEach((button, photo) => {
      button.textContent = `Photo ${photo + 1}: ${SHAPES[shapes[photo]!]!.name}`;
    });
    const losses = LAYOUTS.map(({ frames }) => {
      const kept = frames.map(([, , width, height], photo) => {
        const change = SHAPES[shapes[photo]!]!.ratio / (width / height);

        return Math.min(change, 1 / change);
      });

      return 1 - kept.reduce((sum, share) => sum + share, 0) / kept.length;
    });
    const best = losses.indexOf(Math.min(...losses));

    holder.replaceChildren(
      ...LAYOUTS.map(({ name, frames }, index) => {
        const plot = svg('svg', { viewBox: '-0.1 -0.1 8.2 5.2', 'aria-hidden': 'true' });
        frames.forEach(([x, y, width, height], photo) => {
          const { ratio } = SHAPES[shapes[photo]!]!;
          // The whole photo, as large as it must be to fill its frame. The frame cuts off the rest.
          const wide = Math.max(width, height * ratio);
          const tall = wide / ratio;
          const clip = `layout-${index}-${photo}`;
          const mask = svg('clipPath', { id: clip });
          mask.append(svg('rect', { x: x + 0.06, y: y + 0.06, width: width - 0.12, height: height - 0.12 }));
          const picture = svg('g', { 'clip-path': `url(#${clip})` });
          const left = x + (width - wide) / 2;
          const top = y + (height - tall) / 2;
          // A circle and a cross show how much of the photo is visible.
          picture.append(
            svg('rect', { x: left, y: top, width: wide, height: tall, fill: COLORS[photo]!, opacity: 0.35 }),
            svg('path', { d: `M${left} ${top}l${wide} ${tall}M${left + wide} ${top}l${-wide} ${tall}`, stroke: COLORS[photo]!, 'stroke-width': 0.06 }),
            svg('ellipse', { cx: left + wide / 2, cy: top + tall / 2, rx: wide / 2, ry: tall / 2, fill: 'none', stroke: COLORS[photo]!, 'stroke-width': 0.06 }),
          );
          plot.append(mask, picture);
        });
        plot.append(svg('path', { d: 'M4 -0.1V5.1', stroke: 'var(--ink)', 'stroke-width': 0.06, 'stroke-dasharray': '0.2 0.14' }));

        return html('div', index === best ? 'best' : '', plot, html('p', '', html('b', '', name), html('br'), `cuts off ${Math.round(losses[index]! * 100)}%`));
      }),
    );
    find(root, '[data-result]').textContent = `"${LAYOUTS[best]!.name}" wins. It cuts off ${Math.round(losses[best]! * 100)}% of the average photo.`;
  };

  draw();
});

demo('#demo-grid', (root) => {
  const TILES = 6;
  /** The posts that the profile shows before you scroll. */
  const SHOWN = 9;
  const LUNCHES = ['🍜', '🥗', '🍛'];
  const starts = [...root.querySelectorAll<HTMLButtonElement>('[data-start]')];
  const next = find<HTMLButtonElement>(root, '[data-next]');
  let start = TILES - 1;
  /** The newest post first. A number is a tile of the picture. */
  let posts: (number | string)[] = [3, 4, 5];

  const resultText = () => {
    const first = posts.findIndex((post) => typeof post === 'number');
    const isWhole = first !== -1 && Array.from({ length: TILES }, (_, tile) => posts[first + tile] === tile).every(Boolean);
    const isVisible = posts.slice(0, SHOWN).filter((post) => typeof post === 'number').length === TILES;

    if (posts.length === 0) {
      return 'Nothing posted yet.';
    }

    if (next.disabled && !isVisible) {
      return 'So much lunch. The picture has moved down, and you have to scroll for the rest of it.';
    }

    if (isWhole) {
      return first % 3 === 0 ? 'The picture is whole.' : `Off by ${first % 3}. The rows don't match any more.`;
    }

    return next.disabled ? 'All six tiles are there, but the picture is broken.' : `${posts.filter((post) => typeof post === 'number').length} of ${TILES} tiles posted.`;
  };

  const draw = () => {
    for (const button of starts) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.start) === start));
    }

    next.disabled = posts.filter((post) => typeof post === 'number').length === TILES;
    const cells = Array.from({ length: SHOWN }, (_, place) => {
      const post = posts[place];
      const cell = html('i', '', typeof post === 'string' ? post : '');

      if (typeof post === 'number') {
        cell.style.backgroundImage = `url("${cove}")`;
        cell.style.backgroundPosition = `${(post % 3) * 50}% ${Math.floor(post / 3) * 100}%`;
      }

      return cell;
    });
    find(root, '.profile').replaceChildren(...cells);
    find(root, '[data-result]').textContent = resultText();
  };

  for (const button of starts) {
    button.addEventListener('click', () => {
      start = Number(button.dataset.start);
      posts = [];
      draw();
    });
  }

  next.addEventListener('click', () => {
    const posted = posts.filter((post) => typeof post === 'number').length;
    posts.unshift(Math.abs(start - posted));
    draw();
  });
  find(root, '[data-lunch]').addEventListener('click', () => {
    posts.unshift(LUNCHES[posts.filter((post) => typeof post === 'string').length % LUNCHES.length]!);
    draw();
  });
  draw();
});
