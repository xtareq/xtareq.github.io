// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xtareq.github.io',
  // Emit case-studies/pms.html (not case-studies/pms/index.html) so existing URLs keep working.
  build: {
    format: 'file',
    // The CSS is small (~17 KB), so inline it: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Emit both code themes as CSS variables; article.css picks one per site theme.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
