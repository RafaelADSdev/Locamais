import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://locamais.vercuno.com.br',
  adapter: node({ mode: 'standalone', bodySizeLimit: 9 * 1024 * 1024 }),
  security: {
    allowedDomains: [{ hostname: 'locamais.vercuno.com.br', protocol: 'https' }],
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
