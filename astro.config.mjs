import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia SITE por el dominio real cuando se publique.
export default defineConfig({
  site: process.env.SITE || 'https://alejandria.example.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
