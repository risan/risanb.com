import { chart, demo, fillTable, find, html, svg } from '../../../src/scripts/vibes/kit';

/** Page views and clicks on "Buy" in each hour. */
const VIEWS = [22, 15, 11, 9, 12, 21, 44, 78, 104, 31, 118, 126, 139, 131, 128, 136, 147, 158, 171, 183, 164, 121, 78, 41];
const CLICKS = [1, 1, 0, 0, 1, 1, 3, 5, 7, 2, 8, 9, 10, 9, 9, 9, 2, 0, 0, 0, 0, 0, 0, 0];
/** In hours: the website was down from 9:08 to 9:51, and each error is one that a visitor got. */
const DOWN = [9 + 8 / 60, 9 + 51 / 60] as const;
const FIRST_ERROR = 16 + 12 / 60;
const ERRORS = [6, 13, 15, 16, 14, 10, 7, 3];

demo('#demo-day', (root) => {
  const uptime = find<HTMLInputElement>(root, '[data-uptime]');
  const errors = find<HTMLInputElement>(root, '[data-errors]');
  const margins = { left: 30, right: 4, top: 22, bottom: 22 };

  const redraw = chart(find(root, '.demo-chart'), 230, margins, (plot, box) => {
    const x = (hour: number) => box.left + (hour / 24) * (box.right - box.left);
    const line = (values: number[], most: number, bottom: number, top: number, color: string) => {
      const y = (value: number) => bottom - (value / most) * (bottom - top);
      const points = values.map((value, hour) => `${x(hour + 0.5).toFixed(1)} ${y(value).toFixed(1)}`);
      plot.append(svg('path', { d: `M${points.join('L')}`, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
      plot.append(svg('path', { d: `M${box.left} ${bottom}H${box.right}`, stroke: 'var(--rule)' }));
      plot.append(svg('text', { x: box.left - 6, y: y(most) + 4, 'text-anchor': 'end' }, String(most)));
      plot.append(svg('text', { x: box.left - 6, y: bottom + 4, 'text-anchor': 'end' }, '0'));
    };
    // Each line has a scale of its own, one above the other.
    const middle = box.top + (box.bottom - box.top) * 0.62;

    if (uptime.checked) {
      const [from, to] = DOWN.map(x) as [number, number];
      plot.append(svg('rect', { x: from, y: box.top, width: to - from, height: box.bottom - box.top, fill: 'var(--ink)', opacity: 0.16 }));
      plot.append(svg('text', { x: to + 5, y: box.top - 8, 'text-anchor': 'middle', style: 'fill: var(--ink)' }, 'Down, 43 min'));
    }

    if (errors.checked) {
      const wide = (x(1) - x(0)) * 0.6;
      ERRORS.forEach((count, index) => {
        const tall = count * 1.6;
        plot.append(svg('rect', { x: x(16 + index + 0.5) - wide / 2, y: middle - 8 - tall, width: wide, height: tall, rx: 2, fill: 'var(--ink)', opacity: 0.3 }));
      });
      plot.append(svg('path', { d: `M${x(FIRST_ERROR)} ${box.top}V${box.bottom}`, stroke: 'var(--ink)', 'stroke-dasharray': '3 3' }));
      plot.append(svg('text', { x: box.right, y: box.top - 8, 'text-anchor': 'end', style: 'fill: var(--ink)' }, 'New error, 16:12'));
    }

    line(VIEWS, 200, middle, box.top, 'var(--one)');
    line(CLICKS, 10, box.bottom, middle + 18, 'var(--two)');

    for (const hour of [0, 6, 12, 18]) {
      plot.append(svg('text', { x: x(hour), y: box.bottom + 16, 'text-anchor': hour === 0 ? 'start' : 'middle' }, `${hour}:00`));
    }
  });

  const draw = () => {
    const found = [
      uptime.checked && 'At 9:08 the website went down for 43 minutes, so the dip is not a quiet morning.',
      errors.checked && 'At 16:12 a new version went live with a TypeError in the "Buy" button. People kept coming, and the button did nothing.',
    ].filter(Boolean);
    find(root, '[data-story]').textContent = found.join(' ') || 'There is a dip in the morning. Maybe people slept in?';
    redraw();
  };

  uptime.addEventListener('change', draw);
  errors.addEventListener('change', draw);
  fillTable(
    find(root, 'tbody'),
    VIEWS.map((views, hour) => [`${hour}:00`, views, CLICKS[hour]!]),
  );
  draw();
});

demo('#demo-uptime', (root) => {
  const FAILURES_TO_BE_DOWN = 3;
  // After a longer pause, failed checks are no longer in a row.
  const LONGEST_GAP = 5;
  const MAIL_PAUSE = 30;
  const SHOWN = 30;
  const online = find<HTMLInputElement>(root, '[data-online]');
  const inbox = find(root, '[data-inbox]');
  const ten = find<HTMLButtonElement>(root, '[data-ten]');
  const marks: string[] = Array.from({ length: 6 }, () => 'good');
  let now = 6;
  let checked = now;
  let failures = 0;
  let failingSince = 0;
  let downSince: number | null = null;
  let isTold = false;
  let mailedAt = -Infinity;
  let last = true;

  const clock = (minute: number) => `${8 + Math.floor(minute / 60)}:${String(minute % 60).padStart(2, '0')}`;
  const mail = (text: string) => {
    inbox.querySelector('[data-empty]')?.remove();
    inbox.prepend(html('li', '', html('span', '', text), html('span', '', clock(now))));
  };

  const check = (isGood: boolean) => {
    now += 1;
    last = isGood;

    // Without internet here, nothing that fails says anything about the website, and nothing can answer.
    if (!online.checked) {
      marks.push('unknown');

      return;
    }

    marks.push(isGood ? 'good' : 'bad');

    if (isGood) {
      if (downSince !== null && isTold) {
        mail(`example.com is up again, after ${now - downSince} minutes`);
      }

      failures = 0;
      downSince = null;
      isTold = false;
    } else {
      if (failures === 0 || now - checked > LONGEST_GAP) {
        failures = 0;
        failingSince = now;
      }

      failures += 1;

      if (downSince === null && failures >= FAILURES_TO_BE_DOWN) {
        downSince = failingSince;
      }

      if (downSince !== null && !isTold && now - mailedAt >= MAIL_PAUSE) {
        mail('example.com is down: no answer within 10 seconds');
        mailedAt = now;
        isTold = true;
      }
    }

    checked = now;
  };

  const stateText = () => {
    if (!online.checked && marks.at(-1) === 'unknown') {
      return `${clock(now)}: no internet here, so nothing is written down.`;
    }

    if (downSince !== null) {
      const wait = isTold ? '' : ` The last email about it is not 30 minutes old, so this one waits until ${clock(mailedAt + MAIL_PAUSE)}.`;

      return `${clock(now)}: down since ${clock(downSince)}.${wait}`;
    }

    return failures > 0 ? `${clock(now)}: ${failures} failed in a row. Not down yet.` : `${clock(now)}: up.`;
  };

  const draw = () => {
    find(root, '.demo-marks').replaceChildren(...marks.slice(-SHOWN).map((mark) => html('i', mark)));
    find(root, '[data-state]').textContent = stateText();
  };

  const press = (selector: string, isGood: boolean) =>
    find(root, selector).addEventListener('click', () => {
      check(isGood);
      draw();
    });

  press('[data-good]', true);
  press('[data-bad]', false);
  ten.addEventListener('click', () => {
    for (let minute = 0; minute < 10; minute += 1) {
      check(last);
    }

    draw();
  });

  const empty = html('li', '', html('span', '', 'Empty. That is good news.'));
  empty.dataset.empty = '';
  inbox.append(empty);
  draw();
});
