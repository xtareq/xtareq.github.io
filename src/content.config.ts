import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    /** Page heading. */
    title: z.string(),
    /** Shorter name for the home-page card and the "Next" link. */
    cardTitle: z.string(),
    /** Position in the list and in the Next chain. */
    order: z.number(),
    description: z.string(),
    ogDescription: z.string(),
    lede: z.string(),
    facts: z.array(z.object({ k: z.string(), v: z.string() })).length(4),
    tags: z.array(z.string()),
    card: z.object({
      period: z.string(),
      summary: z.string(),
      tags: z.array(z.string()),
    }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { caseStudies };
