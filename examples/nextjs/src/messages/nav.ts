import { message } from '@k8ordo/i18n';

export const home = message({ ja: 'ホーム', en: 'Home' });
export const news = message({ ja: 'お知らせ', en: 'News' });
export const switchTo = message({
  ja: (locale: 'ja' | 'en') => (locale === 'ja' ? '日本語' : 'English'),
  en: (locale) => (locale === 'ja' ? '日本語' : 'English'),
});
export const preferences = message({ ja: '好み', en: 'Preferences' });
export const products = message({ ja: '商品', en: 'Products' });
export const contact = message({ ja: 'お問い合わせ', en: 'Contact' });
export const external = message({ ja: '外部システム', en: 'External' });
export const toDark = message({ ja: 'ダークにする', en: 'Go dark' });
export const toLight = message({ ja: 'ライトにする', en: 'Go light' });
