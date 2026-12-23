import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://harshith.com',
  trailingSlash: 'never',
  output: 'static',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.8,
      lastmod: new Date('2026-12-23'),
      serialize(item) {
        if (item.url === 'https://harshith.com' || item.url === 'https://harshith.com/') {
          item.priority = 1.0;
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
