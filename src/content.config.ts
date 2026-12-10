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

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences, used in lists, the RSS feed and link previews. */
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Set for a post published elsewhere: it is listed here but links out, and has no page of its own. */
    external: z
      .object({ url: z.url(), site: z.string() })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { caseStudies, blog };
