import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const base = process.env.SITE_BASE_PATH || '/';
const prefix = base.replace(/\/$/, '');
const internalMarkdownLinks = {
  name: 'internal-links-base-path',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (
        typeof href === 'string' &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        prefix &&
        href !== prefix &&
        !href.startsWith(prefix + '/')
      )
        ctx.setProperty(node, 'href', prefix + href);
    },
  },
};
export default defineConfig({
  site: process.env.SITE_URL || 'https://elshofinstallatieservice.nl',
  base,
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  markdown: { processor: satteri({ hastPlugins: [internalMarkdownLinks] }) },
  integrations: [
    sitemap({ filter: (url) => !url.includes('/preview/') && !url.includes('/404/') }),
  ],
});
