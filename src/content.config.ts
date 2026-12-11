import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    stage: z.enum(['recommend', 'lines', 'setup', 'troubleshoot']),
    stageLabel: z.string(),
    primaryKeyword: z.string(),
    keywords: z.array(z.string()),
    pubDate: z.string(),
    updatedDate: z.string(),
    readingTime: z.string(),
    order: z.number(),
    showFeaturedBrand: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .optional(),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
