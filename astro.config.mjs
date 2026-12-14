// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Change this to your real address once the site is deployed
  // (e.g. https://my-project.<account>.workers.dev or https://my-domain.com).
  // It's used for canonical URLs, sitemaps and social-sharing previews.
  site: 'https://example.com',

  // Static output: every page becomes a plain .html file at build time.
  // No server needed – which is why hosting can be free.
  output: 'static',

  // Pretty URLs: /chapters/first-light/ instead of /chapters/first-light.html
  trailingSlash: 'ignore',
});
