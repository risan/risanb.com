import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { VIBE_GROUPS } from './lib/vibe-groups';

// A post's slug maps to its URL:
//
//   content/posts/switching-to-hugo.md                       -> /posts/switching-to-hugo/
//   content/posts/vue-chart-component-with-chartjs/index.md  -> /posts/vue-chart-component-with-chartjs/
//
// A missing or renamed frontmatter key fails the build rather than silently
// degrading a page.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './content/posts',
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Shown as "Updated" when later than `date`. */
    lastmod: z.coerce.date().optional(),
    /** For search results, and below the title. */
    description: z.string().trim().min(1),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    /** The picture for shared links: the path of a file in static/. */
    images: z.array(z.string()).default([]),
    /** Drives the homepage featured list. */
    featured: z.boolean().default(false),
    /** Used for <html lang>; some posts are Indonesian. */
    languageCode: z.string().default('en'),
  }),
});

/**
 * Standalone pages. Currently just /about/, which Hugo served from
 * content/about/index.md. Kept in the collection rather than inlined into the
 * .astro page so the prose has one source of truth and its bundle-relative
 * image (risan.jpg) resolves through the same image pipeline as post images.
 */
const about = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './content/about',
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    lastmod: z.coerce.date().optional(),
  }),
});

/** The projects at /vibes/<folder>/. Screenshots and the optional demo.ts live next to index.md. */
const vibes = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './content/vibes',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** For search results and browser tabs: the name, and what it is. */
      searchTitle: z.string().max(46),
      /** One sentence: the dek, the card text, and the start of the text for search results. */
      tagline: z.string(),
      /** A few more sentences for the big card on /vibes/. Only for featured projects. */
      caption: z.string().optional(),
      /** Two or three plain sentences: what it is for, or why I made it. */
      intro: z.string(),
      /** Its place among the featured projects, at the top of /vibes/ and on the homepage. */
      featured: z.number().int().positive().optional(),
      /** When the project started; the newest comes first. */
      date: z.coerce.date(),
      group: z.enum(VIBE_GROUPS),
      url: z.url(),
      /** Only for public repositories. */
      repo: z.url().optional(),
      cover: image(),
      coverAlt: z.string(),
      /** The ones with a screenshot become the tour, the others a short list below it. */
      features: z
        .array(z.object({ name: z.string(), text: z.string(), shot: image().optional(), alt: z.string().optional() }))
        .min(3)
        .refine((features) => features.every(({ shot, alt }) => Boolean(shot) === Boolean(alt)), 'A shot needs an alt text'),
      /** Something that I learned before the agents, and that this project stands on. */
      before: z
        .object({ when: z.string(), text: z.string(), url: z.string().min(1).optional(), link: z.string().min(1).optional() })
        .refine(({ url, link }) => Boolean(url) === Boolean(link), 'A url needs the text of its link')
        .optional(),
      /** The last words before the button at the end: what it costs and needs. */
      call: z.string(),
      /** The languages, frameworks and databases, one per line. Small libraries and services don't belong here. */
      stack: z.array(z.object({ name: z.string(), use: z.string() })).min(1),
    }).refine(({ featured, caption }) => (featured === undefined) === !caption, 'A featured project needs a caption, and only that one'),
});

export const collections = { posts, about, vibes };
