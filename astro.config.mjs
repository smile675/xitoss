// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
// Static output for Cloudflare Workers static assets. Do not set `base`.
export default defineConfig({
  site: 'https://www.xitoss.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
    // the one small stylesheet goes inline: no render-blocking CSS request
    inlineStylesheets: 'always',
  },
  // sitemap-index.xml + sitemap-0.xml from the pages actually built. Pages exist only for
  // live items, so hidden products, services, clients and research never appear (SPEC §3).
  integrations: [
    sitemap({
      filter: (page) => !/\/404(\.html)?$/.test(page),
    }),
  ],
  // DESIGN.md §4: Space Grotesk (headings) + Inter (body), self-hosted.
  // Fontsource files are downloaded at build time and served from our own domain.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      weights: ['600 700'],
      styles: ['normal'],
      subsets: ['latin'],
      formats: ['woff2'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
      formats: ['woff2'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
