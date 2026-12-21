import { getCollection } from 'astro:content';
// Drafts appear in local preview (`npm run dev`, or SHOW_DRAFTS=1) only, never in the public build.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0));
}
