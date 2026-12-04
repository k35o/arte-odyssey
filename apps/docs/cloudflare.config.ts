import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '31074c2d041f3ceb8a5bb3fc51dd3bfa',
  worker: {
    name: 'k8ordo-docs',
    compatibilityDate: '2026-12-04',
    assets: {
      notFoundHandling: '404-page',
    },
    previewUrls: true,
    domains: ['ordo.k8o.me'],
  },
});
