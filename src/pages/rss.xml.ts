import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site?: URL }) {
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  return rss({
    title: `${SITE.name} ${SITE.enName} - 2026–2027 机场推荐与知识门户`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: new Date(article.data.pubDate),
      link: `/articles/${article.id}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
