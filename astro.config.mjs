import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichangvalue.blog',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search/'),
      serialize(item) {
        item.lastmod = '2026-12-10T00:00:00.000Z';
        if (item.url === 'https://jichangvalue.blog/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (
          item.url.includes('/rankings/') ||
          item.url.includes('/brands/') ||
          item.url.includes('/recommend/')
        ) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.75;
          item.changefreq = 'weekly';
        }
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
