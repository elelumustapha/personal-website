import { defineConfig } from 'astro/config';
// Netlify sets URL to the site's own address, including a custom domain added later.
export default defineConfig({ site: process.env.URL || 'http://localhost:4321', trailingSlash: 'ignore' });
