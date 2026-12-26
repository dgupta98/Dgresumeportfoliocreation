import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const kinds = ['research', 'industry', 'hackathon', 'client', 'course', 'personal'] as const;

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      /** One first-person line used on the home showcase. */
      pitch: z.string().optional(),
      /** Project accent colour for its cover art. */
      hue: z.string().optional(),
      summary: z.string(),
      kind: z.enum(kinds),
      year: z.number(),
      period: z.string(),
      role: z.string(),
      team: z.string().optional(),
      stack: z.array(z.string()),
      tags: z.array(z.string()).default([]),
      /** Featured projects get full case studies and appear on the home page, ordered by `order`. */
      featured: z.boolean().default(false),
      order: z.number().default(99),
      status: z.enum(['live', 'shipped', 'in-progress', 'archived']).default('shipped'),
      award: z.string().optional(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      links: z
        .object({
          live: z.url().optional(),
          repo: z.url().optional(),
          video: z.url().optional(),
          paper: z.url().optional(),
        })
        .default({}),
      cover: image().optional(),
      /** Real screenshot of the live product, shown in a browser frame. */
      shot: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { work };
export type WorkKind = (typeof kinds)[number];
