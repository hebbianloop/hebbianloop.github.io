// Canonical identity — the single source the machine face renders from
// (JSON-LD, /api/profile.json, /llms.txt). Keep this in sync with the KB.
export const profile = {
  name: 'Shady El Damaty',
  honorific: 'Ph.D.',
  tagline: 'A mind modeling itself.',
  role: 'Co-founder & CEO, human.tech (Holonym Foundation)',
  summary:
    'Neuroscientist building the identity layer underneath agentic AI. Builds mechanistic models of human behavior — from the neural dynamics of decision-making to decentralized identity and personal AI agents. The same recurrent loop, applied at escalating scale: neuron → brain → identity → agent.',
  location: 'Paris, France · Bridgetown, Barbados',
  email: 'shady@holonym.id',
  url: 'https://hebbianloop.github.io',
  sameAs: [
    'https://twitter.com/hebbianloop',
    'https://www.linkedin.com/in/seldamat/',
    'https://github.com/hebbianloop',
    'https://human.tech',
  ],
  knowsAbout: [
    'Neuroscience', 'Neuroimaging (MRI/fMRI/DTI)', 'Decision neuroscience',
    'Decentralized identity', 'Zero-knowledge systems', 'Agentic AI',
    'Open science infrastructure', 'Machine learning on biomedical data',
  ],
  alumniOf: [
    { name: 'Georgetown University', degree: 'Ph.D. Neuroscience', year: 2020 },
    { name: 'Drexel University', degree: 'M.Sc. Biomedical Engineering / Neuroengineering', year: 2013 },
    { name: 'University of Rochester', degree: 'B.Sc. Neuroscience', year: 2011 },
  ],
  works: [
    { name: 'human.tech / Holonym', role: 'Co-founder & CEO', status: 'shipping', url: 'https://human.tech',
      desc: 'The identity layer underneath agentic AI — Wallet-as-a-Passport, Human Passport, Human Network, Trident ID.' },
    { name: 'Shimmer', role: 'Founder', status: 'running', url: 'https://github.com/hebbianloop/shimmer',
      desc: 'A personal agent that models me by reading my own knowledge base.' },
    { name: 'Glimmer', role: 'Author', status: 'research', url: 'https://github.com/hebbianloop/caisc2026-glimmer-paper',
      desc: 'Reproducibility as knowledge-graph navigation — AI-native neuroimaging. CAISc 2026 (submitted).' },
    { name: 'Opscientia', role: 'Founder & Director', status: 'active', url: '',
      desc: 'Decentralized infrastructure for open science.' },
  ],
  currents: ['creative', 'business', 'science'],
  // the machine face — how an agent queries this identity
  endpoints: {
    profile: '/api/profile.json',
    feed: '/api/feed.json',
    media: '/api/media.json',
    rss: '/rss.xml',
    llms: '/llms.txt',
    index: '/api.json',
  },
};
