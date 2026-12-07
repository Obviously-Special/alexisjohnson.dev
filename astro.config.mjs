// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { inkLight, inkDark } from './src/lib/code-themes.mjs';

export default defineConfig({
  site: 'https://alexisjohnson.dev',
  // Astro 7 drops whitespace between inline elements by default; keep it.
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: inkLight, dark: inkDark },
      defaultColor: false,
    },
  },
});
