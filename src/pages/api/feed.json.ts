import type { APIRoute } from 'astro';
import { profile } from '../../data/profile.js';
import { getFeedItems } from '../../lib/feed.js';

// JSON Feed 1.1 — https://jsonfeed.org
export const GET: APIRoute = async () => {
  const items = await getFeedItems();
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${profile.name} — feed`,
    home_page_url: profile.url,
    feed_url: profile.url + profile.endpoints.feed,
    description: `What ${profile.name} is up to, aggregated across sources.`,
    authors: [{ name: profile.name, url: profile.url }],
    items: items.map((it) => ({
      id: it.url || `${profile.url}/feed#${it.id}`,
      title: it.title,
      content_text: it.summary || it.title,
      url: it.url || `${profile.url}/feed`,
      date_published: it.date,
      tags: [it.kind, it.source],
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
