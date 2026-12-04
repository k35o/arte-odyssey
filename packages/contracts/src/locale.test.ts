import { afterEach, describe, expect, it } from 'vite-plus/test';

import { localeSetSlot, localeSourcesSlot, localeStorageSlot } from './globals';
import {
  acceptLocale,
  currentLocale,
  localeStorage,
  namedLocale,
  plugLocaleSource,
} from './locale';

afterEach(() => {
  localeSetSlot.set(undefined);
});

const set = {
  default: 'ja',
  is: (value: unknown): boolean => value === 'ja' || value === 'en',
};

const inScope = <T>(fn: () => T): T => {
  const storage = localeStorage();
  if (storage === null) throw new Error('no AsyncLocalStorage in this runtime');
  return storage.run('', fn);
};

describe('acceptLocale', () => {
  it('makes the locale a route’s params named the current one', () => {
    localeSetSlot.set(set);
    expect(
      inScope(() => {
        acceptLocale({ locale: 'en', id: 1 });
        return currentLocale();
      }),
    ).toBe('en');
  });

  it('leaves a value the set does not have, and params naming no locale, alone', () => {
    localeSetSlot.set(set);
    expect(
      inScope(() => {
        acceptLocale({ locale: 'fr' });
        acceptLocale({ id: 1 });
        return currentLocale();
      }),
    ).toBe('ja');
  });

  it('does nothing while no locale set is defined', () => {
    expect(
      inScope(() => {
        acceptLocale({ locale: 'en' });
        return currentLocale();
      }),
    ).toBeNull();
  });

  it('refuses a locale where there is no AsyncLocalStorage to keep it in, rather than render the default', () => {
    localeSetSlot.set(set);
    const saved = localeStorageSlot.get();
    const { getBuiltinModule } = process;
    try {
      localeStorageSlot.set(undefined);
      Object.assign(process, { getBuiltinModule: undefined });
      expect(() => acceptLocale({ locale: 'en' })).toThrow(
        /^locales\.params: this runtime has no AsyncLocalStorage/u,
      );
      expect(() => acceptLocale({ locale: 'fr' })).not.toThrow();
    } finally {
      Object.assign(process, { getBuiltinModule });
      localeStorageSlot.set(saved);
    }
  });
});

describe('plugLocaleSource', () => {
  afterEach(() => {
    localeSourcesSlot.set(undefined);
  });

  it('names the current locale from the plugged source, ahead of LocaleStorage', () => {
    localeSetSlot.set(set);
    plugLocaleSource(() => 'en');
    expect(
      inScope(() => {
        acceptLocale({ locale: 'ja' });
        return currentLocale();
      }),
    ).toBe('en');
  });

  it('leaves the locale to LocaleStorage where the source names none, and checks what it names against the set', () => {
    localeSetSlot.set(set);
    plugLocaleSource(() => undefined);
    expect(
      inScope(() => {
        acceptLocale({ locale: 'en' });
        return currentLocale();
      }),
    ).toBe('en');
    plugLocaleSource(() => 'fr');
    expect(currentLocale()).toBe('ja');
    expect(namedLocale()).toBe('fr');
  });
});
