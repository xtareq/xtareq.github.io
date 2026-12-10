import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts newest first. Drafts show while running `npm run dev`, never in a build. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Posts that have a page on this site (not links to other sites). */
export async function getLocalPosts(): Promise<Post[]> {
  return (await getPosts()).filter((p) => !p.data.external);
}

export const postHref = (post: Post) => post.data.external?.url ?? `/blog/${post.id}.html`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "SEP 2025" */
export const formatMonth = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`.toUpperCase();
/** "3 Sep 2025" */
export const formatDate = (d: Date) => `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

/** Minutes to read, at about 220 words a minute. */
export function readingTime(post: Post): number {
  const words = (post.body ?? '').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** "DEV COMMUNITY · SEP 2025 · TYPESCRIPT" */
export const postMeta = (post: Post) =>
  [post.data.external?.site ?? 'POST', formatMonth(post.data.pubDate), ...post.data.tags]
    .join(' · ')
    .toUpperCase();
