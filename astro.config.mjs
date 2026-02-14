// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bloxburg-house-ideas.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/best/'),
      serialize(item) {
        item.lastmod = new Date('2026-02-14');
        return item;
      },
    }),
  ],
});
