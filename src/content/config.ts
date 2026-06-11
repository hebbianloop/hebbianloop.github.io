import { defineCollection, z } from 'astro:content';

// Activity feed — one markdown file per item. Shimmer commits these; the
// GitHub Action also merges public GitHub activity at build time.
const feed = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['post', 'ship', 'release', 'talk', 'press', 'note']).default('note'),
    url: z.string().optional(),
    source: z.string().default('shady'),
    summary: z.string().optional(),
  }),
});

// Talks, podcasts, press, conference appearances — one file per appearance.
const media = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['talk', 'podcast', 'press', 'conference', 'panel']),
    venue: z.string().optional(),
    location: z.string().optional(),
    url: z.string().optional(),
    embed: z.string().optional(), // YouTube/Spotify embed URL
    summary: z.string().optional(),
  }),
});

export const collections = { feed, media };
