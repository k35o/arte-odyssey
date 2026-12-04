'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { locales } from '../i18n';
import { switchTo } from '../messages/nav';

export function LocaleSwitch() {
  const pathname = usePathname();
  const current = locales.getLocale();
  return (
    <nav className="flex gap-2">
      {locales.all
        .filter((locale) => locale !== current)
        .map((locale) => (
          <Link
            href={locales.localize(pathname, locale) as Route}
            hrefLang={locale}
            key={locale}
            lang={locale}
          >
            {switchTo(locale)}
          </Link>
        ))}
    </nav>
  );
}
