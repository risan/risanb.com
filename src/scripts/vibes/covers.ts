/** The moving covers: they play while they are on the screen, and one button pauses all of them. */
const STORAGE_KEY = 'vibe-covers';

const covers = [...document.querySelectorAll<HTMLElement>('.vibe-cover:has(video)')].map((root) => ({
  root,
  video: root.querySelector('video')!,
  button: root.querySelector('button')!,
  visible: false,
  loading: false,
}));

type Cover = (typeof covers)[number];

function saved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function playsByDefault(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };

  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData;
}

let on = saved() ? saved() === 'on' : playsByDefault();

/**
 * Cloudflare's static assets ignore Range requests, and Safari doesn't play a video from such a
 * server. The files are small, so load the whole file and play it from memory.
 */
async function load(cover: Cover): Promise<void> {
  cover.loading = true;

  try {
    const response = await fetch(cover.video.dataset.src!);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    cover.video.src = URL.createObjectURL(await response.blob());
    update(cover);
  } catch {
    // The picture stays, and the next time that the cover comes into view tries again.
    cover.loading = false;
  }
}

function update(cover: Cover): void {
  const { video, button, visible } = cover;
  button.hidden = false;
  button.classList.toggle('paused', !on);
  button.setAttribute('aria-label', on ? 'Pause the animations' : 'Play the animations');

  if (!on || !visible) {
    video.pause();
    return;
  }

  if (!video.src) {
    if (!cover.loading) {
      void load(cover);
    }

    return;
  }

  video.play().catch((error: DOMException) => {
    // A phone that saves its battery only plays a video after a tap.
    if (error.name === 'NotAllowedError') {
      on = false;
      covers.forEach(update);
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const cover = covers.find(({ root }) => root === target)!;
      cover.visible = isIntersecting;
      update(cover);
    }
  },
  { threshold: 0.25 },
);

for (const cover of covers) {
  // Safari only starts by itself when the property is set too.
  cover.video.muted = true;
  cover.video.addEventListener('playing', () => cover.video.classList.add('ready'));
  cover.button.addEventListener('click', () => {
    on = !on;

    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      // Without storage, the choice is only for this page.
    }

    covers.forEach(update);
  });
  observer.observe(cover.root);
}
