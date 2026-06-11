import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profile } from '../../data/profile.js';

export const GET: APIRoute = async () => {
  const media = await getCollection('media');
  const items = media
    .map((m) => ({
      title: m.data.title,
      kind: m.data.kind,
      venue: m.data.venue ?? null,
      location: m.data.location ?? null,
      date: m.data.date.toISOString().slice(0, 10),
      url: m.data.url ?? null,
      summary: m.data.summary ?? '',
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return new Response(JSON.stringify({ name: `${profile.name} — talks & media`, count: items.length, items }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
