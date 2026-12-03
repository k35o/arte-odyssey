'use client';

import { ColorSchemeProvider } from '@k8ordo/color-scheme';
import { ToastProvider } from '@k8ordo/ui';
import type { ReactNode } from 'react';

import { colorScheme } from '../color-scheme';
// メッセージと ui の組み込み文言は、ブラウザでも集合が定義されていないと読めない。
// ルートが描く client module から読み込んで、ブラウザでも定義する
import '../i18n';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ColorSchemeProvider scheme={colorScheme}>
      <ToastProvider>{children}</ToastProvider>
    </ColorSchemeProvider>
  );
}
