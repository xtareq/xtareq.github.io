// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xtareq.github.io',
  // Emit case-studies/pms.html (not case-studies/pms/index.html) so existing URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
});
