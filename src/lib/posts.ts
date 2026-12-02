import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'> & { date: Date };

export const POSTS_PER_PAGE = 5;

/** The publish date comes from the file name, as it did in Jekyll. */
function dateFromFile(filePath: string | undefined): Date {
  const match = filePath?.match(/(\d{4})-(\d{2})-(\d{2})-[^/]+\.md$/);
  if (!match) throw new Error(`Post file name must start with YYYY-MM-DD: ${filePath}`);
  const [, year, month, day] = match;
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
}

/** All field notes, newest first. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('posts');
  return entries
    .map((entry) => ({ ...entry, date: dateFromFile(entry.filePath) }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const postUrl = (post: Post) => `/${post.id}/`;

/** "09 Jul 2020", used in note lists. */
export const shortDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "9 July 2020", used on article pages. */
export const longDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Category pages keep the Jekyll URLs, e.g. /category/GO/. */
export const categoryUrl = (category: string) => `/category/${category}/`;
