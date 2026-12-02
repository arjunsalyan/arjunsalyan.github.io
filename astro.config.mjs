// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arjunsalyan.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
