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

/** A project with pictures, colours or fonts gets a page of its own. */
export const hasPage = (p: { gallery: unknown[]; colours: unknown[]; fonts: unknown[] }) =>
  p.gallery.length + p.colours.length + p.fonts.length > 0;

export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
