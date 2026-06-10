import { defineConfig } from 'astro/config';

// User site (hebbianloop.github.io) serves from the domain root, so no base path.
export default defineConfig({
  site: 'https://hebbianloop.github.io',
  output: 'static',
  build: { format: 'directory' },
});
