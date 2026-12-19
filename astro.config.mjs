// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://ricardovilardi.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
