import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://geelongalterations.com.au',
  // BASE_PATH is only for test builds under a sub-folder; the real domain uses '/'.
  base: process.env.BASE_PATH || '/',
  // Small CSS: inline it so the first paint does not wait for extra requests on slow phones.
  build: { inlineStylesheets: 'always' },
});
