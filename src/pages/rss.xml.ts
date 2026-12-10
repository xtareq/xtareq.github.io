import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getPosts, postHref } from '../lib/blog';

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();
  return rss({
    title: `${site.name} — Writing`,
    description: 'Writing on TypeScript, .NET, AI and software design.',
    site: context.site!,
    items: posts
      .filter((p) => !p.data.draft)
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: postHref(post),
        categories: post.data.tags,
      })),
    customData: '<language>en</language>',
  });
};
