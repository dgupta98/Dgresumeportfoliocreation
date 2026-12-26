import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;

/** Canonical order: featured case studies first (by `order`), then live sites, then newest first. */
export async function getWork(): Promise<Work[]> {
  return (await getCollection('work')).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order || Number(b.data.status === 'live') - Number(a.data.status === 'live') || b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
  );
}

/** Stable "FIG. nn" number for a project, identical on every page. */
export function figOf(all: Work[], id: string) {
  return all.findIndex((w) => w.id === id) + 1;
}

export const kindLabel: Record<Work['data']['kind'], string> = {
  research: 'Research',
  industry: 'Industry',
  hackathon: 'Hackathon',
  client: 'Client',
  course: 'Course project',
  personal: 'Personal',
};
