import type { APIRoute } from 'astro';
import { profile } from '../data/profile.js';

// llms.txt convention — a concise, LLM-readable map of this identity.
export const GET: APIRoute = () => {
  const b = profile.url;
  const works = profile.works.map((w) => `- [${w.name}](${w.url || b}) — ${w.role} · ${w.status}. ${w.desc}`).join('\n');
  const body = `# ${profile.name}, ${profile.honorific}

> ${profile.tagline} ${profile.summary}

- Role: ${profile.role}
- Based: ${profile.location}
- Contact: ${profile.email}
- Site: ${b}

## Expertise
${profile.knowsAbout.map((k) => `- ${k}`).join('\n')}

## Work
${works}

## Education
${profile.alumniOf.map((a) => `- ${a.degree}, ${a.name} (${a.year})`).join('\n')}

## Querying this identity (machine-readable)
This site exposes a machine face. All endpoints are static JSON/text, no auth.
- Profile (JSON): ${b}${profile.endpoints.profile}
- Activity feed (JSON Feed): ${b}${profile.endpoints.feed}
- Talks & media (JSON): ${b}${profile.endpoints.media}
- RSS: ${b}${profile.endpoints.rss}
- Endpoint index: ${b}${profile.endpoints.index}

## Links
${profile.sameAs.map((s) => `- ${s}`).join('\n')}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
