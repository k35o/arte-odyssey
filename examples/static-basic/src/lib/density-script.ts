import { densityState } from './density-state';

// ディレクティブを持たないモジュールに置き、コンポーネントと vite.config.ts の
// csp が同じ本文を読む
export const densityScript = `(() => {
  const s = ${densityState.inlineRead()};
  if (s && s.density === 'compact') {
    document.documentElement.dataset.density = 'compact';
  }
})();`;
