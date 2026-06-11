import type { APIRoute } from 'astro';
import { profile } from '../../data/profile.js';

// Discovery document: tells an agent what it can query and how.
export const GET: APIRoute = () => {
  const base = profile.url;
  const doc = {
    name: profile.name,
    description: 'Machine-readable index of this identity. All endpoints are static JSON/text, no auth.',
    person: base + profile.endpoints.profile,
    endpoints: {
      profile: { url: base + profile.endpoints.profile, type: 'application/json', desc: 'Identity, roles, works, expertise.' },
      feed: { url: base + profile.endpoints.feed, type: 'application/feed+json', desc: 'Recent activity, aggregated (JSON Feed 1.1).' },
      media: { url: base + profile.endpoints.media, type: 'application/json', desc: 'Talks, podcasts, press, conference appearances.' },
      rss: { url: base + profile.endpoints.rss, type: 'application/rss+xml', desc: 'Feed as RSS.' },
      llms: { url: base + profile.endpoints.llms, type: 'text/plain', desc: 'Human/LLM-readable summary (llms.txt convention).' },
    },
    contact: { email: profile.email },
    updated: profile.url,
  };
  return new Response(JSON.stringify(doc, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
