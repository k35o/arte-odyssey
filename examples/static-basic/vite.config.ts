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
      // ポリシーはアプリが決める。フレームワークは自分のインラインスクリプトと
      // head に書く空の style のハッシュを足して、ページごとの <meta> に書く。
      // アプリのインラインスクリプト（color-scheme と密度）は、そのハッシュをここで許す
      csp: {
        'script-src': [
          "'self'",
          await colorSchemeScriptHash(colorScheme),
          await scriptHash(densityScript),
        ],
        'style-src': ["'self'"],
        'object-src': ["'none'"],
        'base-uri': ["'none'"],
      },
    }),
  ],
});
