# shimmer-site

Personal site for Shady El Damaty — the **Shimmer** aesthetic (Death Stranding austerity × Annihilation iridescence), built on [Astro](https://astro.build).

> A mind modeling itself. `neuron → brain → identity → agent`

## Status

**Step 1 — lock the look.** This branch is a design prototype: the landing page and the blog index in the new aesthetic. Once the look is approved, step 2 builds out the full blog (markdown content collections for `creative / business / science`) and the gallery.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → dist/
npm run preview
```

## Structure

```
src/
  layouts/Base.astro        # shell: fonts, topbar, shimmer field + topography, reveal
  components/
    ShimmerField.astro       # living strand-network (canvas)
    Topography.astro         # faint topographic contour lines (SVG)
  styles/global.css          # the Shimmer design system + tokens
  data/posts.js              # sample posts (→ markdown collections in step 2)
  pages/
    index.astro              # landing: hero · work · writing · gallery · about · contact
    blog/index.astro         # writing, filtered by current (creative/business/science)
```

## Deploy (step 2)

Build with a GitHub Action and publish to GitHub Pages (`hebbianloop.github.io`). A `CNAME` file wires a custom domain (e.g. `eldamaty.id`) when chosen.
