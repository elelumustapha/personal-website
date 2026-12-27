import { getCollection } from 'astro:content';
import links from '../content/pages/links.json';

/** Splits text from the admin area into paragraphs at blank lines. */
export const paras = (t?: string) => (t ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Links to other websites open in a new tab. */
export const to = (href?: string) =>
  /^https?:/.test(href ?? '') ? { href, target: '_blank', rel: 'noopener' } : { href };

export const chatLink = links.whatsappNumber ? `https://wa.me/${links.whatsappNumber.replace(/\D/g, '')}` : '';

/** On Netlify, photos are resized on the fly so that large uploads still load fast. */
export const img = (src: string, width: number) =>
  process.env.NETLIFY && src.startsWith('/') && !src.endsWith('.svg')
    ? `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}` : src;

export const posts = async () =>
  (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
export const projects = async () =>
  (await getCollection('projects', (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);

/** A project with pictures, colours, fonts or case study sections gets a page of its own. */
export const hasPage = (p: { gallery: unknown[]; colours: unknown[]; fonts: unknown[]; sections: unknown[] }) =>
  p.gallery.length + p.colours.length + p.fonts.length + p.sections.length > 0;

export const rgb = (code: string) => [1, 3, 5].map((i) => parseInt(code.slice(i, i + 2), 16));
export const dark = (code: string) => { const [r, g, b] = rgb(code); return r * 0.299 + g * 0.587 + b * 0.114 < 110; };

export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
