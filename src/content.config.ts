import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies: src/content/work/*.mdx. Frontmatter follows CLAUDE.md.
// The locked Odei Purchases case does NOT live here: it is served from
// /work/odei-purchases/ behind the Pages Function, never from this collection.
const work = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      company: z.string(),
      summary: z.string(),
      role: z.string(),
      timeline: z.string(),
      team: z.string(),
      status: z.string(),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
      locked: z.boolean().default(false),
      order: z.number(),
      // Optional until real screenshots exist; the page shows a red slot instead.
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { work };
