import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');

  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** A page bundle ('foo/index') and a flat file ('foo') share the URL '/posts/foo/'. */
export function postSlug(post: Post): string {
  return post.id.replace(/\/index$/, '');
}

export function postUrl(post: Post): string {
  return `/posts/${postSlug(post)}/`;
}

/** The posts that share the most tags with this one; the newest first when they share as many. */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const shared = (other: Post) => other.data.tags.filter((tag) => post.data.tags.includes(tag)).length;

  return posts
    .filter((other) => other.id !== post.id && other.data.languageCode === post.data.languageCode && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}

/** Group posts by each of their tags or categories, keeping the input order within a group. */
export function groupByTerm(posts: Post[], field: 'tags' | 'categories'): Map<string, Post[]> {
  const groups = new Map<string, Post[]>();

  for (const post of posts) {
    for (const term of post.data[field]) {
      const group = groups.get(term);

      if (group) {
        group.push(post);
      } else {
        groups.set(term, [post]);
      }
    }
  }

  return groups;
}
