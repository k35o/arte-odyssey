import { ColorSchemeScript } from '@k8ordo/color-scheme';
import type { ReactNode } from 'react';

import { colorScheme } from '../color-scheme';
import { Providers } from '../components/providers';
import { SiteHeader } from '../components/site-header';
import { locales } from '../i18n';

import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  const locale = locales.getLocale();
  return (
    // ColorSchemeScript がサーバーの描いていない dark を足すので、その差分は報告させない
    <html
      dir={locales.definitions[locale].dir}
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <ColorSchemeScript scheme={colorScheme} />
      </head>
      <body className="bg-bg-base text-fg-base">
        <Providers>
          <SiteHeader />
          <main className="mx-auto flex max-w-xl flex-col gap-6 p-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
