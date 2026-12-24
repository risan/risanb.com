import { fillTable, find, html, number } from '../../../src/scripts/vibes/kit';

const API = 'https://quran-json.risanb.com';

interface Verse {
  id: number;
  text: string;
  number_in_hafs?: number[];
}

/** Shows chapter 1 exactly as the dataset serves it. The text is never typed, cut or changed here. */
function readingsDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll('button')];
  const list = find(root, '.demo-list');
  const status = find(root, '[data-status]');
  let current = '';

  const show = async (button: HTMLButtonElement) => {
    const script = button.value;
    const path = `/text/${script}/chapters/1.json`;
    current = script;

    for (const each of buttons) {
      each.setAttribute('aria-pressed', String(each === button));
    }

    find(root, '[data-path]').textContent = `GET ${path}`;
    status.textContent = 'Loading';

    try {
      const response = await fetch(`${API}${path}`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const { verses } = (await response.json()) as { verses: Verse[] };

      // Another button was pressed while this one was loading.
      if (current !== script) {
        return;
      }

      list.replaceChildren(
        ...verses.map((verse) => {
          const hafs = verse.number_in_hafs ?? [verse.id];
          const text = html('span', 'arabic', verse.text);
          text.lang = 'ar';
          text.dir = 'rtl';
          const same = hafs.length === 1 && hafs[0] === verse.id;
          const inHafs = `${hafs.join(' and ')} in Hafs`;

          return html('li', '', html('span', '', `Verse ${verse.id} · `, same ? inHafs : html('mark', '', inHafs)), text);
        }),
      );
      status.textContent = button.dataset.about ?? '';
    } catch {
      if (current === script) {
        list.replaceChildren();
        status.textContent = 'The dataset did not answer. Try again in a moment.';
      }
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => void show(button));
  }

  // The first one loads when the reader gets close to it.
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();

        if (!current) {
          void show(buttons[0]!);
        }
      }
    },
    { rootMargin: '300px' },
  );
  observer.observe(root);
}

const FILE_LIMIT = 20_000;
const CHAPTERS = 114;
const VERSES = 6_236;

function filesDemo(root: HTMLElement) {
  const input = find<HTMLInputElement>(root, 'input');

  const draw = () => {
    const editions = Number(input.value);
    const layouts = [
      { name: 'One file per verse', files: editions * VERSES, download: '7 requests' },
      { name: 'One file per chapter, and one with everything', files: editions * (CHAPTERS + 1), download: '1 request, 1.5 KB' },
      { name: 'Only one file with everything', files: editions, download: '1 request, 1.5 MB' },
    ];

    find(root, '[data-editions]').textContent = number(editions);
    input.setAttribute('aria-valuetext', `${editions} editions`);
    fillTable(
      find(root, 'tbody'),
      layouts.map(({ name, files, download }) => [
        name,
        number(files),
        files > FILE_LIMIT ? 'No' : 'Yes',
        download,
      ]),
    );
  };

  input.addEventListener('input', draw);
  draw();
}

readingsDemo(find(document, '#demo-readings'));
filesDemo(find(document, '#demo-files'));
