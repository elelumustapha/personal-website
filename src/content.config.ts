import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().nullish().transform((v) => v ?? '');
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform((v) => v ?? []);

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
      file: text, fileLabel: text,
      gallery: list(z.object({ image: text, alt: text, caption: text, background: text, wide: z.boolean().default(false) })),
      colours: list(z.object({ name: text, code: z.string().regex(/^#[0-9a-f]{6}$/i), use: text })),
      fonts: list(z.object({ name: text, sample: text, use: text, link: text })),
    }),
  }),
};
