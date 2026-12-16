import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: set to the real domain before launch (also update public/robots.txt).
export default defineConfig({
  site: 'https://lampsonlawn.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
