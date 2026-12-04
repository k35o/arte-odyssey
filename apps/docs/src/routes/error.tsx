'use client';

import type { ErrorProps } from '@k8ordo/framework';

import { ErrorFallback } from '../components/error-fallback';

/**
 * ロケールのレイアウト自身（ヘッダーやプロバイダ）が throw したときの最後の
 * 受け皿。ルートレイアウトの <body> の中に、枠なしの全画面で描かれる。
 * ページの失敗はもう一段内側の routes/[locale]/error.tsx が先に受ける。
 */
export default function RootError({ reset }: ErrorProps) {
  return <ErrorFallback fullScreen resetErrorBoundary={reset} />;
}
