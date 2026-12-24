/** The moving covers: they play while they are on the screen, and one button pauses all of them. */
const STORAGE_KEY = 'vibe-covers';

interface Cover {
  root: Element;
  video: HTMLVideoElement;
  button: HTMLButtonElement;
  visible: boolean;
  /** This one can't play. It tries again after a click, or when it comes back into view. */
  failed: boolean;
  download?: AbortController;
}

const covers: Cover[] = [...document.querySelectorAll<HTMLVideoElement>('.vibe-cover video')].map((video) => {
  const root = video.closest('.vibe-cover')!;

  return { root, video, button: root.querySelector('button')!, visible: false, failed: false };
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let on = playsByItself();

/** Only a pause is remembered. A click on play must not override the settings of the visitor on the next page. */
function playsByItself(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'off') {
      return false;
    }
  } catch {
    // Without storage, a pause is only for this page.
  }

  return !reducedMotion.matches && !connection?.saveData;
}

function remember(): void {
  try {
    if (on) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, 'off');
    }
  } catch {
    // Same as above.
  }
}

/**
 * Cloudflare's static assets ignore Range requests, and Safari doesn't play a video from such a
 * server. The files are small, so load the whole file and play it from memory.
 */
async function load(cover: Cover): Promise<void> {
  const download = new AbortController();
  cover.download = download;

  try {
    const response = await fetch(cover.video.dataset.src!, { signal: download.signal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const file = await response.blob();

    if (!download.signal.aborted) {
      cover.download = undefined;
      cover.video.src = URL.createObjectURL(file);
      update(cover);
    }
  } catch {
    if (!download.signal.aborted) {
      cover.download = undefined;
      fail(cover);
    }
  }
}

function fail(cover: Cover): void {
  cover.failed = true;
  update(cover);
}

function update(cover: Cover): void {
  const { video, button } = cover;
  const playing = on && !cover.failed;
  button.hidden = false;
  button.classList.toggle('paused', !playing);
  button.setAttribute('aria-label', playing ? 'Pause the animations' : 'Play the animations');

  if (!playing || !cover.visible || document.hidden) {
    cover.download?.abort();
    cover.download = undefined;
    video.pause();
  } else if (video.src) {
    video.play().catch((error: DOMException) => {
      // AbortError only means that it was paused before it could start. The usual other reason:
      // a phone that saves its battery only plays a video after a tap.
      if (error.name !== 'AbortError') {
        fail(cover);
      }
    });
  } else if (!cover.download) {
    void load(cover);
  }
}

function updateAll(): void {
  covers.forEach(update);
}

function startOver(): void {
  on = playsByItself();
  updateAll();
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const cover = covers.find(({ root }) => root === target)!;
      cover.visible = isIntersecting;

      if (!isIntersecting) {
        cover.failed = false;
      }

      update(cover);
    }
  },
  { threshold: 0.25 },
);

for (const cover of covers) {
  const { root, video, button } = cover;
  // Safari only starts by itself when the property is set too.
  video.muted = true;
  video.addEventListener('playing', () => video.classList.add('ready'));

  video.addEventListener('error', () => {
    video.classList.remove('ready');
    URL.revokeObjectURL(video.src);
    video.removeAttribute('src');
    fail(cover);
  });

  button.addEventListener('click', () => {
    on = button.classList.contains('paused');
    remember();

    for (const other of covers) {
      other.failed = false;
    }

    updateAll();
  });

  observer.observe(root);
}

document.addEventListener('visibilitychange', updateAll);
reducedMotion.addEventListener('change', startOver);

// Another tab paused them, or the back button shows this page as it was before the pause.
addEventListener('storage', ({ key }) => {
  if (key === STORAGE_KEY) {
    startOver();
  }
});

addEventListener('pageshow', ({ persisted }) => {
  if (persisted) {
    startOver();
  }
});
