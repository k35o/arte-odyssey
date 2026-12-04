---
"@k8ordo/i18n": major
---

`locales.paramsSchema`を`locales.params`に名前を変えました。中身は`field.object({ locale: field.enum(…) })`の宣言のままです。宣言はもうスキーマではないので、名前から外しました。

移行: `[locale]`のレイアウトの`export const { paramsSchema } = locales;`は、`export const paramsSchema = locales.params;`と書きます。
