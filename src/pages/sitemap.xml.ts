import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { SITE } from '../data/site';

export async function GET() {
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  const staticPaths = [
    '/',
    '/recommend/',
    '/rankings/',
    '/best-airports/',
    '/stable-airports/',
    '/cheap-airports/',
    '/value-airports/',
    '/vpn-airports/',
    '/clash-airports/',
    '/brands/',
    '/compare/',
    '/lines/',
    '/clash-tutorials/',
    '/guides/',
    '/articles/',
    '/faq/',
    '/about/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
    '/corrections/',
    '/changelog/',
    '/sitemap-html/',
  ];

  const brandPaths = BRANDS.map((b) => `/brands/${b.slug}/`);
  const articlePaths = articles.map((a) => ({
    path: `/articles/${a.id}/`,
    lastmod: `${a.data.updatedDate}T00:00:00.000Z`,
  }));

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    ...staticPaths.map((p) => ({
      loc: `${SITE.url}${p}`,
      lastmod: `${SITE.updatedAt}T00:00:00.000Z`,
      priority: p === '/' ? '1.0' : '0.8',
    })),
    ...brandPaths.map((p) => ({
      loc: `${SITE.url}${p}`,
      lastmod: `${SITE.updatedAt}T00:00:00.000Z`,
      priority: '0.9',
    })),
    ...articlePaths.map((a) => ({
      loc: `${SITE.url}${a.path}`,
      lastmod: a.lastmod,
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
