import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts: one Markdown file each in src/content/posts.
// A file named 2026-12-07-my-post.md is served at /writing/my-post/.
const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // For how-tos: what it was tried on, e.g. "ROG Xbox Ally X, Bazzite". Shown under the date.
    tested: z.string().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).nullable().default([]).transform((t) => t ?? []),
  }),
});

// Standalone pages such as /about and /now: one Markdown file each in src/content/pages.
const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { posts, pages };
