'use client';

import { inBrowser, plugLocaleSource } from '@k8ordo/contracts';
import { createContext, use } from 'react';
import type { ReactNode } from 'react';

const LocaleContext = createContext<string | undefined>(undefined);

// ブラウザでは描画の外（イベントハンドラー、effect）でも読まれ、そこでは
// context を読めない。URL も、Next のソフトナビゲーションの描画中はまだ前の
// ものを指す。だから描いた値をモジュールに覚え、描画の内でも外でもそれを返す
let rendered: string | undefined;

plugLocaleSource(inBrowser ? () => rendered : () => use(LocaleContext));

/**
 * The client half of `LocaleProvider`: the locale the RSC render read, for
 * the Client Components below it — through context while they render on the
 * server, and as the value it last rendered in the browser.
 */
export function LocaleScope({
  locale,
  children,
}: {
  readonly locale: string;
  readonly children: ReactNode;
}) {
  // oxlint-disable-next-line react/globals -- 上の rendered のとおり、描画の外から読む値をここで覚える
  if (inBrowser) rendered = locale;
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
