import { getCollection } from 'astro:content';

// Map raw GitHub public events into feed items. Dedupes push events per
// repo per day so a busy day doesn't flood the feed.
function mapGitHubEvents(events) {
  const out = [];
  const seenPush = new Set();
  for (const e of events) {
    const repo = e.repo?.name?.replace(/^hebbianloop\//, '') ?? e.repo?.name;
    const date = e.created_at;
    const day = date?.slice(0, 10);
    const repoUrl = e.repo ? `https://github.com/${e.repo.name}` : undefined;
    let item = null;
    switch (e.type) {
      case 'PushEvent': {
        const key = `${repo}@${day}`;
        if (seenPush.has(key)) break;
        seenPush.add(key);
        const n = e.payload?.size ?? e.payload?.commits?.length ?? 0;
        if (n < 1) break; // skip empty/branch-only pushes
        item = { title: `Pushed ${n} commit${n === 1 ? '' : 's'} to ${repo}`, kind: 'ship', url: repoUrl };
        break;
      }
      case 'ReleaseEvent':
        item = { title: `Released ${repo} ${e.payload?.release?.tag_name ?? ''}`.trim(), kind: 'release', url: e.payload?.release?.html_url ?? repoUrl };
        break;
      case 'PullRequestEvent':
        if (e.payload?.action === 'opened')
          item = { title: `Opened a pull request in ${repo}`, kind: 'ship', url: e.payload?.pull_request?.html_url ?? repoUrl };
        break;
      case 'CreateEvent':
        if (e.payload?.ref_type === 'repository')
          item = { title: `Started a new repository: ${repo}`, kind: 'ship', url: repoUrl };
        break;
    }
    if (item) out.push({ id: `gh-${e.id}`, date: new Date(date).toISOString(), source: 'github', summary: '', ...item });
  }
  return out;
}

// Unified feed: Shimmer/Shady-authored items (content collection) merged with
// live GitHub activity, newest first. GitHub fetch is best-effort.
export async function getFeedItems({ includeGitHub = true } = {}) {
  const local = await getCollection('feed');
  let items = local.map((e) => ({
    id: e.slug,
    title: e.data.title,
    date: e.data.date.toISOString(),
    kind: e.data.kind,
    url: e.data.url ?? null,
    source: e.data.source ?? 'shady',
    summary: e.data.summary ?? '',
  }));

  if (includeGitHub) {
    try {
      const res = await fetch('https://api.github.com/users/hebbianloop/events/public?per_page=30', {
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'hebbianloop-site' },
      });
      if (res.ok) items = items.concat(mapGitHubEvents(await res.json()));
    } catch { /* offline / rate-limited — fall back to authored items only */ }
  }

  items.sort((a, b) => new Date(b.date) - new Date(a.date));
  return items;
}
