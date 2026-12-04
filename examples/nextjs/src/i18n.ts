import { defineLocales } from '@k8ordo/i18n';
import type { LocaleOf } from '@k8ordo/i18n';

export const locales = defineLocales({
  locales: {
    ja: { timeZone: 'Asia/Tokyo', dir: 'ltr' },
    en: { timeZone: 'UTC', dir: 'ltr' },
  },
});

// @k8ordo/framework の外なので、Register は生成されない。集合の隣に書く
declare module '@k8ordo/i18n' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Register は宣言のマージで広げる
  interface Register {
    locale: LocaleOf<typeof locales>;
  }
}
