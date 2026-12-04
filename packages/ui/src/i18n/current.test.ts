import { defineLocales } from '@k8ordo/i18n';
import { resetLocaleRegistry } from '@k8ordo/i18n/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vite-plus/test';

import { resetMessageRegistry } from '../testing';
import { getLocale, getMessages, registerMessages } from './current';
import { en } from './en';
import { ja } from './ja';

// @k8ordo/i18n の集合も ui の辞書も globalThis に登録されるので、テストの
// 前後でどちらも消す
const reset = (): void => {
  resetLocaleRegistry();
  resetMessageRegistry();
};
beforeEach(reset);
afterEach(reset);

const tokyo = { timeZone: 'Asia/Tokyo', dir: 'ltr' } as const;
const utc = { timeZone: 'UTC', dir: 'ltr' } as const;

describe('getMessages', () => {
  it('speaks English where the application has defined no locale set', () => {
    expect(getLocale()).toBe('en');
    expect(getMessages()).toBe(en);
  });

  it("follows @k8ordo/i18n's current locale, which is the set's default when nothing names one", () => {
    const locales = defineLocales({ locales: { ja: tokyo, en: utc } });
    expect(getMessages()).toBe(ja);
    expect(locales.run('en', () => getMessages())).toBe(en);
  });

  it("reads a regional tag's language when the tag has no text of its own", () => {
    const locales = defineLocales({
      locales: { 'ja-JP': tokyo, 'en-US': utc },
    });
    expect(getMessages()).toBe(ja);
    expect(locales.run('en-US', () => getMessages())).toBe(en);
  });

  it('reads a registered dictionary, and a registered one over the built-in', () => {
    const locales = defineLocales({ locales: { ja: tokyo, fr: utc } });
    const fr = { ...en, close: 'Fermer' };
    registerMessages('fr', fr);
    expect(locales.run('fr', () => getMessages().close)).toBe('Fermer');
    registerMessages('ja', { ...ja, close: '閉じる（Esc）' });
    expect(getMessages().close).toBe('閉じる（Esc）');
  });

  it('refuses a locale nothing has text for, naming how to register it', () => {
    const locales = defineLocales({ locales: { ja: tokyo, fr: utc } });
    expect(() => locales.run('fr', () => getMessages())).toThrow(
      /^getMessages: no built-in text for "fr" — register it with registerMessages\("fr", …\)/u,
    );
  });

  it('refuses to register a tag that is not BCP 47, naming it', () => {
    expect(() => {
      registerMessages('en_US', en);
    }).toThrow(/^registerMessages: "en_US" is not a BCP 47 language tag$/u);
  });

  it('goes back to the built-in text once the registered dictionaries are reset', () => {
    registerMessages('en', { ...en, close: 'Dismiss' });
    expect(getMessages().close).toBe('Dismiss');
    resetMessageRegistry();
    expect(getMessages()).toBe(en);
  });
});
