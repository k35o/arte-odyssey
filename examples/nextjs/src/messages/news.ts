import { message } from '@k8ordo/i18n';

export const title = message({ ja: 'お知らせ', en: 'News' });
export const documentTitle = message({
  ja: 'お知らせ｜k8ordo × Next.js',
  en: 'News | k8ordo × Next.js',
});
export const count = message({
  ja: (n: number) => `${String(n)}件のお知らせ`,
  en: (n) => `${String(n)} ${n === 1 ? 'item' : 'items'}`,
});
