// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import fumadocs from '@fumadocs/astro';
import { remarkMdxMermaid } from '@fumadocs/satteri/remark-mdx-mermaid';

// Absolute URLs (RSS, canonical) need the deployed origin; set SITE_URL at build time.
const env = /** @type {Record<string, string | undefined>} */ (
  /** @type {any} */ (globalThis).process?.env ?? {}
);

export default defineConfig({
  site: env.SITE_URL,
  base: env.BASE_PATH,
  integrations: [
    fumadocs({
      components: './src/components/mdx.tsx',
      mdastPlugins: [remarkMdxMermaid()],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
