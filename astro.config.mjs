import { defineConfig } from 'astro/config';

export default defineConfig({
  // The temporary GitHub Pages address lives under a sub-folder; the real domain will use '/'.
  base: process.env.BASE_PATH || '/',
  // Small CSS: inline it so the first paint does not wait for extra requests on slow phones.
  build: { inlineStylesheets: 'always' },
});
