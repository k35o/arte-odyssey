import { href } from '@k8ordo/framework';
import type { LayoutProps } from '@k8ordo/framework';

import { SchemeToggle } from '../components/scheme';
import { Where } from '../components/where';
import { locales } from '../i18n';

// ディレクティブなし = Server Component（既定）。配色のスクリプトと Provider は、
// src/color-scheme.ts を見つけたフレームワークが <head> と全体の周りに置く
export default function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = locales.getLocale();
  return (
    <html dir={locales.definitions[locale].dir} lang={locale}>
      <head>
        <meta charSet="utf-8" />
      </head>
      <body>
        <nav>
          {/* Navigation API の下では素の <a> がそのままクライアント遷移 */}
          <a href={href('/')}>home</a> <a href={href('/products')}>products</a>{' '}
          <a href={href('/products/:id', { id: 1 })}>product 1</a>{' '}
          <a href={href('/guide')}>guide</a>{' '}
          <a href={href('/members')}>members</a> <SchemeToggle />
        </nav>
        <Where />
        <main>{children}</main>
      </body>
    </html>
  );
}
