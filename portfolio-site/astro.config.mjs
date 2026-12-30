// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // The real address of the site. Used for the main address (canonical) and the page list (sitemap).
  site: 'https://daeyoungkimdesign.com',
  server: { port: 4321 },
  // Images inside case studies: smaller copies are made at build time, and each screen loads the size it needs.
  image: { layout: 'constrained' },
  // The dev server may also read the content folder next to this one.
  vite: { server: { fs: { allow: ['.', '../content'] } } },
});
