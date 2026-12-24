import { demo, fillTable, find, html, number } from '../../../src/scripts/vibes/kit';

const API = 'https://quran-json.risanb.com';

interface Verse {
  id: number;
  text: string;
  number_in_hafs?: number[];
}

interface Script {
  id: string;
  license: { attribution: string; url: string; version?: string; notice?: string };
}

async function load<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return (await response.json()) as T;
}

/** The credit that the publisher of a text asks for, with the links and the notice that belong to it. */
function creditOf({ attribution, url, version, notice }: Script['license']): (Node | string)[] {
  const link = (text: string, href: string) => {
    const anchor = html('a', '', text);
    anchor.href = href;

    return anchor;
  };
  const [, name = attribution, site = url] = attribution.match(/^(.*?) \((https:[^)]+)\)/) ?? [];
  const parts = ['Text: ', link(name, site), version ? `, version ${version}, ` : ', ', link('licence', url), '.'];

  return notice ? [...parts, html('details', '', html('summary', '', 'Copyright notice'), notice)] : parts;
}

/** Shows chapter 1 exactly as the dataset serves it. The text is never typed, cut or changed here. */
function readingsDemo(root: HTMLElement) {
  const buttons = [...root.querySelectorAll('button')];
  const list = find(root, '.demo-list');
  const status = find(root, '[data-status]');
  let request = 0;

  const show = async (button: HTMLButtonElement) => {
    const script = button.value;
    const path = `/text/${script}/chapters/1.json`;
    request += 1;
    const mine = request;
    status.textContent = `Loading ${button.textContent}`;

    try {
      const [{ scripts }, { verses }] = await Promise.all([
        load<{ scripts: Script[] }>('/manifest.json'),
        load<{ verses: Verse[] }>(path),
      ]);
      const license = scripts.find(({ id }) => id === script)?.license;

      // Without its credit a text may not be shown, and without the numbers the comparison would be a guess.
      if (!license || (script !== 'uthmani' && verses.some((verse) => !verse.number_in_hafs?.length))) {
        throw new Error(`${script} is not complete`);
      }

      // Another button was pressed while this one was loading.
      if (mine !== request) {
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
      find(root, '[data-source]').replaceChildren(...creditOf(license));
      find(root, '[data-path]').textContent = `GET ${path}`;
      status.textContent = button.dataset.about ?? '';

      for (const each of buttons) {
        each.setAttribute('aria-pressed', String(each === button));
      }
    } catch {
      if (mine === request) {
        status.textContent = `${button.textContent} did not load. Try again in a moment.`;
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

        if (request === 0) {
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

demo('#demo-readings', readingsDemo);
demo('#demo-files', filesDemo);
