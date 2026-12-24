/** Small helpers that the demos of the project pages share. The styles are in src/styles/demo.css. */

export interface Box {
  width: number;
  height: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface Margins {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export type Attributes = Record<string, string | number>;

export const number = (value: number): string => Math.round(value).toLocaleString('en');

/** The element that `selector` finds in `root`. A demo without one of its elements is a bug, so it throws. */
export function find<T extends Element = HTMLElement>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);

  if (!element) {
    throw new Error(`The demo has no ${selector}`);
  }

  return element;
}

/** Says that a demo does not work, instead of leaving buttons that do nothing. */
export function giveUp(root: Element): void {
  const title = root.querySelector('.demo-title');
  root.replaceChildren(...(title ? [title] : []), html('p', 'demo-note', 'This demo could not start here. The text around it does not need it.'));
}

/** Starts one demo. When it fails, the other demos of the page still start. */
export function demo(selector: string, start: (root: HTMLElement) => void): void {
  const root = find(document, selector);

  try {
    start(root);
  } catch (error) {
    giveUp(root);
    reportError(error);
  }
}

export function svg(name: string, attributes: Attributes = {}, text = ''): SVGElement {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, String(value));
  }

  element.textContent = text;

  return element;
}

export function html<K extends keyof HTMLElementTagNameMap>(
  name: K,
  className = '',
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(name);
  element.className = className;
  element.append(...children);

  return element;
}

/**
 * Draws an SVG that fills `.demo-chart`, again on each resize and each call of the returned function.
 * `margins` is the space around the plot for the axis labels.
 */
export function chart(
  holder: HTMLElement,
  height: number,
  margins: Margins,
  draw: (plot: SVGElement, box: Box) => void,
): () => void {
  const redraw = () => {
    const width = holder.clientWidth;

    if (width === 0) {
      return;
    }

    const plot = svg('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' });
    draw(plot, {
      width,
      height,
      left: margins.left,
      right: width - margins.right,
      top: margins.top,
      bottom: height - margins.bottom,
    });
    holder.querySelector('svg')?.remove();
    holder.prepend(plot);
  };

  new ResizeObserver(redraw).observe(holder);

  return redraw;
}

/** A tooltip in `.demo-chart`. `x` is where the hovered point is; the tooltip stays inside the chart. */
export function tooltip(holder: HTMLElement): {
  show: (x: number, title: string, rows: { color?: string; value: string; label: string }[]) => void;
  hide: () => void;
} {
  const tip = html('div', 'demo-tip');
  tip.hidden = true;
  holder.append(tip);

  return {
    show(x, title, rows) {
      tip.replaceChildren(
        html('b', '', title),
        ...rows.map(({ color, value, label }) => {
          const row = html('div', '', html('b', '', value), ` ${label}`);

          if (color) {
            const key = html('i', 'demo-key');
            key.style.background = color;
            row.prepend(key);
          }

          return row;
        }),
      );
      tip.hidden = false;
      const beside = x > holder.clientWidth / 2 ? x - tip.offsetWidth - 10 : x + 10;
      tip.style.left = `${Math.max(0, Math.min(beside, holder.clientWidth - tip.offsetWidth))}px`;
    },
    hide() {
      tip.hidden = true;
    },
  };
}

/**
 * Lets the reader pick one point of a line chart with a mouse, a finger or the arrow keys. For a screen reader the
 * chart is a slider, and `describe` is what it says. Call the returned function after the data has changed.
 */
export function scrub(
  holder: HTMLElement,
  { label, margins, points, last = () => points() - 1, describe, pick }: {
    label: string;
    margins: Margins;
    /** How many points the x axis has. */
    points: () => number;
    /** The last point that can be picked, when the line stops before the axis does. */
    last?: () => number;
    describe: (index: number) => string;
    pick: (index: number | null) => void;
  },
): () => void {
  let index: number | null = null;

  const announce = () => {
    const now = index ?? last();
    holder.setAttribute('aria-valuemax', String(last()));
    holder.setAttribute('aria-valuenow', String(now));
    holder.setAttribute('aria-valuetext', describe(now));
  };

  const select = (next: number | null) => {
    index = next === null ? null : Math.min(last(), Math.max(0, next));
    announce();
    pick(index);
  };

  const selectAt = (event: PointerEvent) => {
    const { left, width } = holder.getBoundingClientRect();
    const share = (event.clientX - left - margins.left) / (width - margins.left - margins.right);
    select(Math.round(share * (points() - 1)));
  };

  holder.tabIndex = 0;
  holder.setAttribute('role', 'slider');
  holder.setAttribute('aria-label', label);
  holder.setAttribute('aria-valuemin', '0');
  announce();

  holder.addEventListener('pointerdown', (event) => {
    // The chart is drawn again on each move, so the pointer belongs to the holder and not to a part of the drawing.
    holder.setPointerCapture(event.pointerId);
    selectAt(event);
  });
  holder.addEventListener('pointermove', selectAt);
  holder.addEventListener('pointerleave', (event) => {
    // A finger always leaves when it is lifted, and the reader still wants to see the value then.
    if (event.pointerType === 'mouse' && document.activeElement !== holder) {
      select(null);
    }
  });
  holder.addEventListener('focus', () => select(index ?? last()));
  holder.addEventListener('blur', () => select(null));
  holder.addEventListener('keydown', (event) => {
    const now = index ?? last();
    const target = {
      ArrowLeft: now - 1,
      ArrowDown: now - 1,
      ArrowRight: now + 1,
      ArrowUp: now + 1,
      PageDown: now - 12,
      PageUp: now + 12,
      Home: 0,
      End: last(),
    }[event.key];

    if (target !== undefined) {
      event.preventDefault();
      select(target);
    }
  });

  return () => {
    if (index !== null && index > last()) {
      select(last());
    } else {
      announce();
    }
  };
}

/** Fills the `<tbody>` of the table under a chart. */
export function fillTable(body: Element, rows: (string | number)[][]): void {
  body.replaceChildren(
    ...rows.map((cells) => html('tr', '', ...cells.map((cell) => html('td', '', String(cell))))),
  );
}
