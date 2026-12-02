import { defineConfig } from 'vite-plus';

// テストの設定はここに置く。ビルドした成果物をブラウザで開く node のテストなので、
// vite.config.ts が積むフレームワークのプラグインはここでは要らない
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
