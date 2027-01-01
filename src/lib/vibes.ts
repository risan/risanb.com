import { getCollection, type CollectionEntry } from 'astro:content';
import { OPEN_DATA, VIBE_GROUPS } from './vibe-groups';

export type Vibe = CollectionEntry<'vibes'>;

/** All projects in the order of the index page: the featured ones, then by group, newest first, except for the open data. */
export async function getVibes(): Promise<Vibe[]> {
  const vibes = await getCollection('vibes');

  return vibes.sort(
    (a, b) =>
      (a.data.featured ?? Infinity) - (b.data.featured ?? Infinity) ||
      VIBE_GROUPS.indexOf(a.data.group) - VIBE_GROUPS.indexOf(b.data.group) ||
      OPEN_DATA.indexOf(a.id) - OPEN_DATA.indexOf(b.id) ||
      b.data.date.valueOf() - a.data.date.valueOf() ||
      a.id.localeCompare(b.id),
  );
}

export function vibeUrl(vibe: Vibe): string {
  return `/vibes/${vibe.id}/`;
}

const videos = import.meta.glob<string>('../../content/vibes/*/cover.mp4', { query: '?url', import: 'default', eager: true });

/** The moving version of the cover, for projects that have a cover.mp4. */
export function vibeVideo(vibe: Vibe): string | undefined {
  return videos[`../../content/vibes/${vibe.id}/cover.mp4`];
}
