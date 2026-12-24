/**
 * What the cover scenes share. A scene draws itself from the time alone, so the recorder can ask for any frame and
 * the loop closes exactly. The first frame is also the still picture. Open a scene in the browser to see it move.
 */
export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const mix = (from, to, part) => from + (to - from) * part;
export const ease = (part) => (part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2);
export const easeOut = (part) => 1 - (1 - part) ** 3;
/** How far `time` is between two moments, from 0 to 1. */
export const between = (time, from, to) => clamp((time - from) / (to - from));
/** 0, then 1 from `from` until `to`, then 0 again, with soft edges of `edge` seconds. */
export const during = (time, from, to, edge = 0.5) => ease(between(time, from, from + edge)) * (1 - ease(between(time, to - edge, to)));
export const $ = (selector) => document.querySelector(selector);

/** A canvas over the whole scene, sharp on every screen. */
export function canvas(selector) {
  const element = $(selector);
  element.width = 2400;
  element.height = 1500;
  const pen = element.getContext('2d');
  pen.scale(2, 2);

  return pen;
}

/** The same "random" numbers on each run. */
export function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** Starts a scene of `seconds`. `draw(time)` gets a time from 0 to `seconds`. */
export async function scene(seconds, draw) {
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
  draw(0);
  window.scene = { seconds, draw };

  if (!location.search.includes('still')) {
    const loop = (now) => {
      draw((now / 1000) % seconds);
      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }
}
