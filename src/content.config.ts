import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Field notes keep their Jekyll file names (YYYY-MM-DD-slug.md) and URLs (/slug/). */
const POST_FILE = /^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$/;

const posts = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(POST_FILE, '$4'),
  }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    // Jekyll allowed a single category or a list.
    categories: z
      .union([z.string(), z.array(z.string())])
      .transform((value) => (Array.isArray(value) ? value : [value])),
    image: z.string().optional(),
  }),
});

export const collections = { posts };
