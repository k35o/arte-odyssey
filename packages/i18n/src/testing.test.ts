import { acceptLocale, currentLocale } from '@k8ordo/contracts';
import { afterEach, describe, expect, it } from 'vite-plus/test';

import { defineLocales } from './locales';
import { message } from './message';
import { resetLocales } from './testing';

declare module './register' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    locale: 'ja' | 'en';
  }
}

const tokyo = { timeZone: 'Asia/Tokyo', dir: 'ltr' } as const;
const utc = { timeZone: 'UTC', dir: 'ltr' } as const;

afterEach(() => {
  resetLocales();
});

describe('resetLocales', () => {
  it('leaves no locale set, so a message refuses and a library reads no locale', () => {
    defineLocales({ locales: { ja: tokyo, en: utc } });
    const home = message({ ja: 'ホーム', en: 'Home' });
    expect(home()).toBe('ホーム');

    resetLocales();

    expect(currentLocale()).toBeNull();
    expect(() => home()).toThrow(/no locale set is defined on this server/u);
  });

  it('drops the locale a route’s params entered with the storage it was kept in', () => {
    defineLocales({ locales: { ja: tokyo, en: utc } });
    acceptLocale({ locale: 'en' });
    expect(currentLocale()).toBe('en');

    resetLocales();
    defineLocales({ locales: { ja: tokyo, en: utc } });

    expect(currentLocale()).toBe('ja');
  });
});
