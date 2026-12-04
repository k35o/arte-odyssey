import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'k8ordo-vrt',
    compatibilityDate: '2026-12-04',
    previewUrls: true,
  },
});
