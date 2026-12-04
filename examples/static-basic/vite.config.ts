import { colorSchemeScriptHash } from '@k8ordo/color-scheme';
import { framework, scriptHash } from '@k8ordo/framework/vite';
import { defineConfig } from 'vite';

import { colorScheme } from './src/color-scheme';
import { densityScript } from './src/lib/density-script';

export default defineConfig({
  plugins: [
    framework({
      mode: 'static',
      // site は配信元の origin。request.url の origin と sitemap.xml の URL になる
      site: 'https://example.test',
      // どの応答にも付く。vite dev・vite preview・serve が送り、ビルドは
      // Netlify と Cloudflare が読む _headers に書く
      headers: { 'X-Content-Type-Options': 'nosniff' },
      // ポリシーはフレームワークがページごとの <meta> に書き、自分のインライン
      // スクリプトをハッシュで許す。アプリのインラインスクリプト（color-scheme と
      // 密度）は、そのハッシュをここで足す。スタイルの要素も絞ると、
      // フレームワークが head に書く空の style はビルドがハッシュで許す
      csp: {
        'script-src': [
          await colorSchemeScriptHash(colorScheme),
          await scriptHash(densityScript),
        ],
        'style-src': ["'self'"],
      },
    }),
  ],
});
