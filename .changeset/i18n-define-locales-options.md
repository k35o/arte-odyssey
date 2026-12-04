---
"@k8ordo/i18n": major
---

`defineLocales`は、ロケールの一覧と既定のロケールを1つのオブジェクトで受け取るようにしました。ほかのパッケージの`defineX({ … })`と同じ形です。1つのロケールの設定の型は、`LocaleDefinition`から`LocaleSettings`に名前を変えました。

前の形で呼ぶと、`defineLocales: no locales — list them as { locales: { ja: { timeZone, dir }, … } }`のエラーになります。

移行: ロケールの一覧を`locales`の下に移し、既定のロケールを同じオブジェクトの`default`に書きます。

```ts
// 前
export const locales = defineLocales(
  {
    ja: { timeZone: 'Asia/Tokyo', dir: 'ltr' },
    en: { timeZone: 'UTC', dir: 'ltr' },
  },
  { default: 'en' },
);

// 後
export const locales = defineLocales({
  locales: {
    ja: { timeZone: 'Asia/Tokyo', dir: 'ltr' },
    en: { timeZone: 'UTC', dir: 'ltr' },
  },
  default: 'en',
});
```
