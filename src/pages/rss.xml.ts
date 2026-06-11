import type { APIRoute } from 'astro';
import { profile } from '../data/profile.js';
import { getFeedItems } from '../lib/feed.js';

const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const items = await getFeedItems();
  const b = profile.url;
  const entries = items
    .map((it) => {
      const link = it.url && it.url.startsWith('http') ? it.url : b + (it.url || '/feed');
      return `    <item>
      <title>${esc(it.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">${esc(it.id)}</guid>
      <pubDate>${new Date(it.date).toUTCString()}</pubDate>
      <category>${esc(it.kind)}</category>
      <description>${esc(it.summary || it.title)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(profile.name)} — feed</title>
    <link>${b}</link>
    <atom:link href="${b}${profile.endpoints.rss}" rel="self" type="application/rss+xml" />
    <description>What ${esc(profile.name)} is up to, aggregated across sources.</description>
    <language>en</language>
${entries}
  </channel>
</rss>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
