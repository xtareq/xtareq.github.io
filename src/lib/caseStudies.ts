import { getCollection, type CollectionEntry } from 'astro:content';

export type CaseStudy = CollectionEntry<'caseStudies'>;

/** Published case studies in display order. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  const all = await getCollection('caseStudies', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** URL of a case study page. Kept as .html so links from before the Astro move still work. */
export const caseStudyHref = (entry: CaseStudy) => `/case-studies/${entry.id}.html`;
