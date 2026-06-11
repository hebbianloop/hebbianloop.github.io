// Sample posts to lock the blog look. In the build-out step these become
// markdown content collections (one folder per section). Grounded where real:
// science = the IT-XFMR-LA essay series; business = the "Shimmering" series +
// identity writing; creative = placeholders to be replaced.
export const posts = [
  {
    section: 'science', title: 'Why probing lies (and what to trust instead)',
    blurb: 'We gave a small AI a tiny world and asked if it knew where it was. The standard tools said yes. They were lying — and watching how is the lesson.',
    date: '2026', status: 'drafted', slug: 'why-probing-lies',
  },
  {
    section: 'science', title: 'The reading test where we wrote the book',
    blurb: 'Interpretability has no answer key. Artificial languages are the answer key — worlds small enough to hold the truth.',
    date: '2026', status: 'in progress', slug: 'reading-test',
  },
  {
    section: 'science', title: 'The hyperspace of languages',
    blurb: 'Optimal codes, least-effort, impenetrability — Liu Cixin’s Yun Tianming and the interpretability tax. The intellectual spine.',
    date: '2026', status: 'planned', slug: 'hyperspace-of-languages',
  },
  {
    section: 'business', title: 'Shimmering: building a personal agent at ten months of runway',
    blurb: 'What it looks like to leverage a founder network at the exact moment it matters — and why the tool had to model me, not my calendar.',
    date: '2026', status: 'planned', slug: 'shimmering-01',
  },
  {
    section: 'business', title: 'The control layer for autonomous countries',
    blurb: 'Identity and key-custody as the control surface for sovereign digital infrastructure. Why the deploy-unit is the institution, not the country.',
    date: '2026', status: 'planned', slug: 'control-layer',
  },
  {
    section: 'creative', title: 'On standing at the edge of the Shimmer',
    blurb: 'A short essay on iridescence, mutation, and what it means to build a thing you named after a place you cannot fully see into.',
    date: '2026', status: 'sketch', slug: 'edge-of-the-shimmer',
  },
  {
    section: 'creative', title: 'Field notes from Bridgetown',
    blurb: 'Light, water, and architecture on an island building its own future — and what a nervous system and a nation have in common.',
    date: '2026', status: 'sketch', slug: 'bridgetown-notes',
  },
];

export const sections = [
  { key: 'all', label: 'all' },
  { key: 'creative', label: 'creative' },
  { key: 'business', label: 'business' },
  { key: 'science', label: 'science' },
];
