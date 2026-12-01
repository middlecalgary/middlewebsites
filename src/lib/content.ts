import { getCollection, render } from 'astro:content';

// Draft entries are hidden on the live site. Set PREVIEW_DRAFTS=1 to see them.
const showDrafts = process.env.PREVIEW_DRAFTS === '1';

export async function getSorted(name: 'services' | 'steps' | 'plans' | 'faq') {
  const items = (await getCollection(name)).sort((a: any, b: any) => a.data.order - b.data.order);
  return Promise.all(items.map(async (i: any) => ({ ...i, Content: (await render(i)).Content })));
}

export async function getPortfolio() {
  const all = await getCollection('portfolio');
  return all
    .filter((p) => showDrafts || !p.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
}

export const anchorOf = (id: string) => id.replace(/^\d+-/, '');
