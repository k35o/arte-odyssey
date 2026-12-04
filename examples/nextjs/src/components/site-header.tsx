import Link from 'next/link';

import { locales } from '../i18n';
import {
  contact,
  external,
  home,
  news,
  preferences,
  products,
} from '../messages/nav';
import { LocaleSwitch } from './locale-switch';
import { SchemeToggle } from './scheme-toggle';

export function SiteHeader() {
  const locale = locales.getLocale();
  return (
    <header className="mx-auto flex max-w-xl flex-wrap items-center gap-4 px-8 pt-8">
      <nav className="flex flex-wrap gap-4">
        <Link href={`/${locale}`}>{home()}</Link>
        <Link href={`/${locale}/news`}>{news()}</Link>
        <Link href={`/${locale}/preferences`}>{preferences()}</Link>
        <Link href={`/${locale}/products`}>{products()}</Link>
        <Link href={`/${locale}/contact`}>{contact()}</Link>
        <Link href={`/${locale}/external`}>{external()}</Link>
      </nav>
      <LocaleSwitch />
      <SchemeToggle />
    </header>
  );
}
