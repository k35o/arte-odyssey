import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    fsModuleCache: true,
    include: ['src/**/*.test.ts'],
    globalSetup: ['./global-setup.ts'],
    testTimeout: 30_000,
    hookTimeout: 30_000,
    expect: { poll: { timeout: 10_000 } },
  },
});
