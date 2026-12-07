// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { inkLight, inkDark } from './src/lib/code-themes.mjs';
import { callouts, codeBlockBar } from './src/lib/markdown-plugins.ts';

export default defineConfig({
  site: 'https://alexisjohnson.dev',
  // Astro 7 drops whitespace between inline elements by default; keep it.
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    // Note, Tip, Warning and Cat boxes.
    processor: satteri({ hastPlugins: [callouts] }),
    shikiConfig: {
      themes: { light: inkLight, dark: inkDark },
      defaultColor: false,
      // A bar with the language and a Copy button above each code block.
      transformers: [codeBlockBar],
    },
  },
});
