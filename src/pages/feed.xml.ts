import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';

const escape = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** Atom feed of field notes, served at /feed.xml. */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const updated = posts[0]?.date.toISOString() ?? new Date(0).toISOString();
  const entries = posts
    .map(
      (post) =>
        `<entry><title>${escape(post.data.title)}</title><id>urn:arjun-salyan:post:${post.id}</id><link href="/${post.id}/"/><updated>${post.date.toISOString()}</updated><summary>${escape(post.data.excerpt)}</summary></entry>`,
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Arjun Salyan — Field notes</title><id>urn:arjun-salyan:field-notes</id><link href="/blog/"/><link href="/feed.xml" rel="self"/><updated>${updated}</updated><author><name>Arjun Salyan</name></author>${entries}</feed>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
