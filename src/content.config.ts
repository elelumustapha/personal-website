import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().nullish().transform((v) => v ?? '');
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform((v) => v ?? []);

const point = z.object({ title: text, text });
const screen = point.extend({ image: text, alt: text });
const base = { heading: text, text, background: z.enum(['plain', 'white', 'tint', 'main']).nullish().transform((v) => v ?? 'plain') };
/** The kinds of section a case study is made from, in any order. */
const section = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), ...base }),
  z.object({ type: z.literal('points'), ...base, layout: z.enum(['columns', 'list', 'steps']).default('columns'), items: list(point), screen: screen.nullish() }),
  z.object({ type: z.literal('screens'), ...base, device: z.enum(['phone', 'computer']).default('phone'), layout: z.enum(['row', 'beside', 'slide']).default('row'), items: list(screen) }),
  z.object({ type: z.literal('table'), ...base, columns: list(z.string()), rows: list(z.object({ a: text, b: text, c: text })) }),
  z.object({ type: z.literal('style'), ...base, image: text, alt: text }),
]);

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
      theme: z.object({ main: text, background: text, tint: text, button: text }).nullish(),
      facts: list(point),
      coverScreens: list(z.object({ image: text, alt: text })),
      sections: list(section),
      fonts: list(z.object({ name: text, sample: text, use: text, link: text })),
    }),
  }),
};
