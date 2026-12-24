import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().nullish().transform((v) => v ?? '');

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/posts' }),
    schema: z.object({
      title: z.string(), date: z.coerce.date(), draft: z.boolean().default(false),
      description: text, cover: text, coverAlt: text,
    }),
  }),
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: z.object({
      title: z.string(), summary: text, order: z.number().nullish().transform((v) => v ?? 99),
      featured: z.boolean().default(false), draft: z.boolean().default(false),
      link: text, linkLabel: text, image: text, imageAlt: text,
      builtWith: z.array(z.string()).nullish().transform((v) => v ?? []),
    }),
  }),
};
