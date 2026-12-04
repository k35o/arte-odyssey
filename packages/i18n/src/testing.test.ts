import { acceptLocale } from '@k8ordo/contracts';
import { afterEach, describe, expect, it } from 'vite-plus/test';

import { currentLocale } from './current';
import { defineLocales } from './locales';
import { message } from './message';
import { resetLocaleRegistry } from './testing';

declare module './register' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    locale: 'ja' | 'en';
  }
}

const tokyo = { timeZone: 'Asia/Tokyo', dir: 'ltr' } as const;
const utc = { timeZone: 'UTC', dir: 'ltr' } as const;

afterEach(() => {
  resetLocaleRegistry();
});

describe('resetLocaleRegistry', () => {
  it('leaves no locale set, so a message refuses and the current locale is null', () => {
    defineLocales({ locales: { ja: tokyo, en: utc } });
    const home = message({ ja: 'ホーム', en: 'Home' });
    expect(home()).toBe('ホーム');

    resetLocaleRegistry();

    expect(currentLocale()).toBeNull();
    expect(() => home()).toThrow(/no locale set is defined here/u);
  });

  it('drops the locale a route’s params entered with the storage it was kept in', () => {
    defineLocales({ locales: { ja: tokyo, en: utc } });
    acceptLocale({ locale: 'en' });
    expect(currentLocale()).toBe('en');

    resetLocaleRegistry();
    defineLocales({ locales: { ja: tokyo, en: utc } });

    expect(currentLocale()).toBe('ja');
  });
});
