/** Small helpers that the demos of the project pages share. The styles are in src/styles/demo.css. */

export interface Box {
  width: number;
  height: number;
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
  margins: { left: number; right: number; top: number; bottom: number },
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

/** Fills the `<tbody>` of the table under a chart. */
export function fillTable(body: Element, rows: (string | number)[][]): void {
  body.replaceChildren(
    ...rows.map((cells) => html('tr', '', ...cells.map((cell) => html('td', '', String(cell))))),
  );
}
