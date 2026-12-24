import { getCollection, type CollectionEntry } from 'astro:content';
import { VIBE_GROUPS } from './vibe-groups';

export type Vibe = CollectionEntry<'vibes'>;

/** All projects in the order of the index page: by group, then newest first. */
export async function getVibes(): Promise<Vibe[]> {
  const vibes = await getCollection('vibes');

  return vibes.sort(
    (a, b) =>
      VIBE_GROUPS.indexOf(a.data.group) - VIBE_GROUPS.indexOf(b.data.group) ||
      b.data.date.valueOf() - a.data.date.valueOf() ||
      a.id.localeCompare(b.id),
  );
}

export function vibeUrl(vibe: Vibe): string {
  return `/vibes/${vibe.id}/`;
}
