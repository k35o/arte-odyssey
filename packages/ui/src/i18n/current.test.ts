import { localeSetSlot, uiMessagesSlot } from '@k8ordo/contracts';
import { defineLocales } from '@k8ordo/i18n';
import { afterEach, beforeEach, describe, expect, it } from 'vite-plus/test';

import { getLocale, getMessages, registerMessages } from './current';
import { en } from './en';
import { ja } from './ja';

// @k8ordo/i18n の集合も ui の辞書も globalThis に登録されるので、テストごとに
// 空へ戻し、終わったら元に戻す。
const messagesSlot = uiMessagesSlot<unknown>();

const tokyo = { timeZone: 'Asia/Tokyo', dir: 'ltr' } as const;
const utc = { timeZone: 'UTC', dir: 'ltr' } as const;

let saved: {
  locales: ReturnType<typeof localeSetSlot.get>;
  messages: ReturnType<typeof messagesSlot.get>;
};
beforeEach(() => {
  saved = { locales: localeSetSlot.get(), messages: messagesSlot.get() };
  localeSetSlot.set(undefined);
  messagesSlot.set(undefined);
});
afterEach(() => {
  localeSetSlot.set(saved.locales);
  messagesSlot.set(saved.messages);
});

describe('getMessages', () => {
  it('speaks English where the application has defined no locale set', () => {
    expect(getLocale()).toBe('en');
    expect(getMessages()).toBe(en);
  });

  it("follows @k8ordo/i18n's current locale, which is the set's default when nothing names one", () => {
    const locales = defineLocales({ ja: tokyo, en: utc });
    expect(getMessages()).toBe(ja);
    expect(locales.run('en', () => getMessages())).toBe(en);
  });

  it("reads a regional tag's language when the tag has no text of its own", () => {
    const locales = defineLocales({ 'ja-JP': tokyo, 'en-US': utc });
    expect(getMessages()).toBe(ja);
    expect(locales.run('en-US', () => getMessages())).toBe(en);
  });

  it('reads a registered dictionary, and a registered one over the built-in', () => {
    const locales = defineLocales({ ja: tokyo, fr: utc });
    const fr = { ...en, close: 'Fermer' };
    registerMessages('fr', fr);
    expect(locales.run('fr', () => getMessages().close)).toBe('Fermer');
    registerMessages('ja', { ...ja, close: '閉じる（Esc）' });
    expect(getMessages().close).toBe('閉じる（Esc）');
  });

  it('refuses a locale nothing has text for, naming how to register it', () => {
    const locales = defineLocales({ ja: tokyo, fr: utc });
    expect(() => locales.run('fr', () => getMessages())).toThrow(
      /^getMessages: no built-in text for "fr" — register it with registerMessages\("fr", …\)/u,
    );
  });

  it('refuses to register a tag that is not BCP 47, naming it', () => {
    expect(() => {
      registerMessages('en_US', en);
    }).toThrow(/^registerMessages: "en_US" is not a BCP 47 language tag$/u);
  });
});
