import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://locamais.vercuno.com.br',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
