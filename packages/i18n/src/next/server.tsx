import { localeSetSlot, plugLocaleSource } from '@k8ordo/contracts';
import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';
import { cache, use } from 'react';
import type { ReactNode } from 'react';

import { LocaleScope } from './client';

const parse = (caller: string, value: unknown): string => {
  const set = localeSetSlot.get();
  if (set === undefined) {
    throw new TypeError(
      `${caller}: no locale set is defined — import the module that calls defineLocales from the root layout`,
    );
  }
  if (typeof value !== 'string' || !set.is(value)) notFound();
  return value;
};

// 名前つきの import にすると、[locale] の無いアプリでは Next が書き出す
// モジュールに locale が無く、ビルドが何の話か分からないエラーで止まる
const rootLocale = cache(async (): Promise<string> => {
  const { locale } = rootParams as { locale?: () => Promise<unknown> };
  if (locale === undefined) {
    throw new TypeError(
      '@k8ordo/i18n/next: the root layout has no [locale] segment — it has to be app/[locale]/layout.tsx',
    );
  }
  return parse('@k8ordo/i18n/next', await locale());
});

const accepted = cache((): { locale?: string } => ({}));

plugLocaleSource(() => {
  const cell = accepted();
  // cache が同じものを返さないのは RSC の描画の外（Server Action、Route
  // Handler）。そこでは root params も読めないので、locales.run に任せる
  if (cell !== accepted()) return undefined;
  return cell.locale ?? use(rootLocale());
});

/**
 * Reads the root layout's `[locale]` for the rest of this request. `use()`
 * is not available after an `await`, so an async Server Component that shows
 * text after one awaits this once first; a synchronous one needs nothing.
 *
 * ```tsx
 * export default async function Page() {
 *   const posts = await loadPosts();
 *   await accept();
 *   return <h1>{title()}</h1>;
 * }
 * ```
 */
export const accept = async (): Promise<void> => {
  accepted().locale = await rootLocale();
};

/**
 * Hands the root layout's `[locale]` to the client components below it.
 * Placed once, around `<body>`'s children in `app/[locale]/layout.tsx`.
 */
export async function LocaleProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  return <LocaleScope locale={await rootLocale()}>{children}</LocaleScope>;
}
