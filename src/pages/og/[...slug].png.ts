// Link-preview images: /og/index.png, /og/case-studies/<id>.png, /og/blog/<id>.png, /og/blog.png
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage, type OgCard } from '../../lib/og';
import { site, hero } from '../../data/site';
import { getCaseStudies } from '../../lib/caseStudies';
import { getLocalPosts, formatDate } from '../../lib/blog';

export const getStaticPaths = (async () => {
  const cards: { slug: string; card: OgCard }[] = [
    {
      slug: 'index',
      card: { eyebrow: 'PORTFOLIO', title: site.name, description: hero.role, chips: ['Angular', 'React', 'Node.js', '.NET', 'Python'] },
    },
    {
      slug: 'blog',
      card: { eyebrow: 'WRITING', title: 'Notes from the console', description: `Writing by ${site.name} on TypeScript, .NET and software design.` },
    },
  ];

  for (const cs of await getCaseStudies()) {
    cards.push({
      slug: `case-studies/${cs.id}`,
      card: { eyebrow: 'CASE STUDY', title: cs.data.title, description: cs.data.ogDescription, chips: cs.data.card.tags },
    });
  }

  for (const post of await getLocalPosts()) {
    cards.push({
      slug: `blog/${post.id}`,
      card: { eyebrow: 'WRITING', title: post.data.title, description: post.data.description, chips: [formatDate(post.data.pubDate), ...post.data.tags] },
    });
  }

  return cards.map(({ slug, card }) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage((props as { card: OgCard }).card);
  return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
