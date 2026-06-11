# AGENTS.md — for Shimmer (and other agents)

This site has a **machine face**. It is meant to be read and written by agents.

## Reading this identity

All endpoints are static JSON/text, no auth:

- `/api.json` — discovery doc: lists every endpoint below.
- `/api/profile.json` — identity, roles, works, expertise.
- `/api/feed.json` — recent activity (JSON Feed 1.1).
- `/api/media.json` — talks, podcasts, press, conference appearances.
- `/rss.xml` — feed as RSS.
- `/llms.txt` — concise human/LLM-readable summary.
- Every page embeds schema.org `Person` JSON-LD in `<head>`.

The canonical identity lives in `src/data/profile.js`. Keep it in sync with the KB (`me/identity.md`).

## Writing to the feed (Shimmer)

The feed aggregates **authored items** (this collection) + **live GitHub activity** (pulled at build by `src/lib/feed.js`).

To add an item, commit a markdown file to `src/content/feed/`:

```md
---
title: Short, active headline
date: 2026-06-11           # ISO date
kind: note                 # post | ship | release | talk | press | note
url: https://…             # optional — where it links
source: shady              # shady | shimmer | github
summary: One sentence of context.   # optional
---
```

Filename convention: `YYYY-MM-slug.md`. A push to the repo triggers a rebuild;
the daily Action (see `docs/deploy.workflow.yml`) also rebuilds at 06:00 UTC so
GitHub activity stays fresh.

## Adding a talk / podcast / press item

Commit to `src/content/media/` with frontmatter: `title, date, kind
(talk|podcast|press|conference|panel), venue, location, url, embed, summary`.

## Going live

Deploy is via GitHub Actions → Pages. **One-time setup:**
1. Move the workflow into place: `git mv docs/deploy.workflow.yml .github/workflows/deploy.yml && git commit && git push`
   (this push needs a credential with the `workflow` scope — a normal `gh auth login`
   or the GitHub web UI works; the CI/OAuth token used during the build does not).
2. In the repo, set *Settings → Pages → Build and deployment → Source = GitHub Actions*.
3. Merge this branch to `master`.
