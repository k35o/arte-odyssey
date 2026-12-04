'use client';

import { inBrowser, plugLocaleSource } from '@k8ordo/contracts';
import { createContext, use } from 'react';
import type { ReactNode } from 'react';

const LocaleContext = createContext<string | undefined>(undefined);

// ブラウザでは描画の外（イベントハンドラー、effect）でも読まれるので、文脈ではなく
// 最後に描いた値を返す。Next のソフトナビゲーションの間、location はまだ前の URL を指す
let rendered: string | undefined;

plugLocaleSource(inBrowser ? () => rendered : () => use(LocaleContext));

/**
 * The client half of `LocaleProvider`: the locale the RSC render read, for
 * the client components below it — through context while they render on the
 * server, and as the value it last rendered in the browser.
 */
export function LocaleScope({
  locale,
  children,
}: {
  readonly locale: string;
  readonly children: ReactNode;
}) {
  if (inBrowser) rendered = locale;
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
