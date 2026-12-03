import { message } from '@k8ordo/i18n';

export const title = message({ ja: '好み', en: 'Preferences' });
export const visits = message({
  ja: (count: number) => `${String(count)}回数えました`,
  en: (count) => `Counted ${String(count)} times`,
});
export const count = message({ ja: '数える', en: 'Count' });
export const density = message({
  ja: (value: 'comfortable' | 'compact') =>
    value === 'compact' ? '詰めて表示' : 'ゆったり表示',
  en: (value) => (value === 'compact' ? 'Compact' : 'Comfortable'),
});
export const toggleDensity = message({
  ja: '表示の密度を切り替える',
  en: 'Switch the density',
});
export const compactOnServer = message({
  ja: 'サーバーで詰めて表示にする',
  en: 'Make it compact on the server',
});
