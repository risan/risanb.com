import type { APIRoute } from 'astro';
import { toPlainText } from '../lib/plain-text';
import { getPosts, postSlug, postUrl } from '../lib/posts';
import { getVibes, vibeUrl } from '../lib/vibes';

/**
 * Static search index for the ⌘K modal.
 *
 * Emitted as a real file at /search.json so it is CDN-cacheable and costs
 * nothing on page load — SearchModal fetches it on first open, not on hydrate.
 * That is the whole reason full-text is affordable here: a visitor who never
 * searches downloads zero index bytes.
 *
 * `text` is the flattened body. Fields are kept as separate arrays/strings
 * rather than one blob so MiniSearch can boost title and tags above body prose.
 */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const vibes = await getVibes();

  const postEntries = posts.map((post) => ({
    id: postSlug(post),
    url: postUrl(post),
    title: post.data.title,
    description: post.data.description ?? '',
    date: post.data.date.toISOString().slice(0, 10),
    tags: post.data.tags,
    categories: post.data.categories,
    text: toPlainText(post.body ?? ''),
  }));

  const vibeEntries = vibes.map((vibe) => ({
    id: `vibes/${vibe.id}`,
    url: vibeUrl(vibe),
    title: vibe.data.title,
    description: vibe.data.tagline,
    date: vibe.data.date.toISOString().slice(0, 10),
    tags: vibe.data.stack.map(({ name }) => name),
    categories: ['vibes'],
    text: toPlainText(
      [
        vibe.data.intro,
        ...vibe.data.features.map(({ name, text }) => `${name}. ${text}`),
        vibe.body ?? '',
      ].join('\n\n'),
    ),
  }));

  return Response.json([...postEntries, ...vibeEntries]);
};
