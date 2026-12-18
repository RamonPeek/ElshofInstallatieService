import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const category = z.enum(['warmtepompen', 'verwarming', 'airconditioning', 'service-onderhoud']);
const projects = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace('/index.md', ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category,
      location: z.string().optional(),
      completionDate: z.coerce.date().optional(),
      publishedDate: z.coerce.date().optional(),
      sourceUrl: z.url().optional(),
      relatedServices: z
        .array(z.enum(['warmtepompen', 'airconditioning', 'service-onderhoud']))
        .default([]),
      cover: image(),
      coverAlt: z.string(),
      gallery: z
        .array(z.object({ image: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(true),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
    }),
});
const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    intro: z.string(),
    symbol: z.string(),
    order: z.number(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});
export const collections = { projects, services };
