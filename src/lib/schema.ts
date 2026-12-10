// schema.org structured data (JSON-LD) for search engines.
import { site, contact, skills } from '../data/site';

const abs = (path: string) => new URL(path, site.url).href;
const personId = `${site.url}/#person`;

const sameAs = contact.filter((c) => c.external).map((c) => c.href);

/** Reference to the site owner, for use as an author. */
export const authorRef = { '@id': personId };

export function personGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        url: site.url,
        image: abs(site.portrait),
        jobTitle: 'Full Stack Software Engineer',
        address: { '@type': 'PostalAddress', addressLocality: 'Sylhet', addressCountry: 'BD' },
        email: contact.find((c) => c.k === 'Email')?.href.replace('mailto:', ''),
        sameAs,
        knowsAbout: skills.flatMap((s) => s.items).slice(0, 20),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: authorRef,
      },
    ],
  };
}

export function articleSchema(opts: {
  type: 'Article' | 'BlogPosting';
  headline: string;
  description: string;
  path: string;
  image: string;
  published?: Date;
  modified?: Date;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type,
    headline: opts.headline,
    description: opts.description,
    url: abs(opts.path),
    mainEntityOfPage: abs(opts.path),
    image: abs(opts.image),
    author: { '@type': 'Person', '@id': personId, name: site.name, url: site.url },
    ...(opts.published && { datePublished: opts.published.toISOString() }),
    ...((opts.modified ?? opts.published) && { dateModified: (opts.modified ?? opts.published)!.toISOString() }),
    ...(opts.keywords?.length && { keywords: opts.keywords.join(', ') }),
  };
}
