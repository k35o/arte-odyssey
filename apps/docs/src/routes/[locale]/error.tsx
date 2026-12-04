'use client';

import type { ErrorProps } from '@k8ordo/framework';

import { ErrorFallback } from '../../components/error-fallback';

/**
 * ロケール配下のページが throw したとき、layout の枠の内側に描かれる。
 * error.tsx は params を受け取らないが、文言は自分で URL からロケールを
 * 読むので、ここで渡すものは無い。
 */
export default function LocaleError({ reset }: ErrorProps) {
  return <ErrorFallback resetErrorBoundary={reset} />;
}
