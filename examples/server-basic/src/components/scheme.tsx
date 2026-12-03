'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';

// サーバーは訪問者の設定もシステムも知らないので light で描く。ダークの
// 訪問者では hydrate した直後に値が変わり、その下のページ全体へ伝わる
export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);
  return (
    <button
      data-testid="scheme"
      onClick={() => {
        update({ preference: scheme === 'dark' ? 'light' : 'dark' });
      }}
      type="button"
    >
      scheme: {scheme}
    </button>
  );
}
