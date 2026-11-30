import { defineConfig } from 'astro/config';

// Deploy target: GitHub Pages as a USER site (repo named `navissandhu.github.io`),
// which serves from the domain root — so base stays '/'.
// If you deploy as a project site instead (`/portfolio/`), set base: '/portfolio'
// and prefix internal links accordingly.
export default defineConfig({
  site: 'https://navissandhu.github.io',
  build: { format: 'directory' },
});
