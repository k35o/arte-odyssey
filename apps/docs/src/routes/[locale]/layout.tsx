import type { ReactNode } from 'react';

import { LocaleShell } from '../../components/locale-shell';
import { componentGroups } from '../../data/component-groups';
import { locales } from '../../i18n';

// `/fr/ui` はこのパターンが答えない。宣言が拒んだ pathname は表の次へ
// 進み、最後は not-found（404）になる。ビルドが書き出すロケールは横の
// paths.ts が返す locales.all の分だけなので、静的化でここが拒む pathname は
// 生成されない。
// 受理したロケールは、フレームワークがこの描画の間の文言のロケールにする。
export const paramsSchema = locales.params;

// 宣言を export するファイルは Server Component でなければならない。
// `'use client'` のモジュールから export した値は、RSC 側には client reference
// の代理としてしか届かず、ハンドラが宣言として読めない。だから
// レイアウトの本体（フックを使う）は components/locale-shell.tsx の client
// component に置く。
// レイアウトが受け取る params は宣言していても文字列のまま
// （not-found の下では、宣言が拒んでも描かれるため）。
export default function LocaleLayout({
  params,
  children,
}: {
  params: { locale: string };
  children: ReactNode;
}) {
  return (
    <LocaleShell componentGroups={componentGroups} locale={params.locale}>
      {children}
    </LocaleShell>
  );
}
