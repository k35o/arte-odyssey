---
'@k8ordo/framework': major
'@k8ordo/router': major
'@k8ordo/i18n': major
---

ルートの`paramsSchema`（名前は`params`に変わりました）と`src/env.ts`の宣言を、Standard Schema（zodなど）から`@k8ordo/field`の`field`に替えました。`@k8ordo/state`と`@k8ordo/form`と同じ`field`で、値の種類と制約を書きます。`@k8ordo/field`は`@k8ordo/framework`と`@k8ordo/router`、`@k8ordo/i18n`の必須のpeerになり、`@k8ordo/framework`は`field`も宣言の型もexportしません。

```ts
// src/routes/products/[id]/page.tsx
import { field } from '@k8ordo/field';

export const params = field.object({ id: field.integer({ min: 1 }) });
```

```ts
// src/env.ts
import { field } from '@k8ordo/field';

export const server = field.object({
  DATABASE_URL: field.url({ required: true }),
  POOL_SIZE: field.integer({ min: 1, default: 10 }),
});
export const client = field.object({
  VITE_PAGE_SIZE: field.integer({ default: 20 }),
});
```

- `params`は`field.object(…)`だけを受け取ります。それ以外をexportすると、読む時に`params: …`で投げます。
- 並んだ宣言は、どれもパス名の文字を読みます。前の宣言の出力は読みません。2つが同じparamを宣言したときは、後の宣言の値がページに届きます。
- パターンのparamは空にならないので、宣言したparamの型から`undefined`が外れます。
- `[...path]`は`field.list(field.integer())`のように、区間の並びとして読みます。1つでも読めない区間があれば、そのパターンは答えません。
- paramは区間の文字なので、`field.password()`と`field.file()`、`messages`を受け付けません。生成した表で型エラーになり、読む時に`params: param "id" …`で投げます。
- `src/env.ts`では、相手側の名前の宣言と、`list`や`object`、`password`、`file`、`messages`の宣言を、読む前に拒みます。生成した型でもエラーになります。拒んだ理由の文に値は入りません。
- `@k8ordo/i18n`の`[locale]`の宣言（`locales.params`）は、`field.object({ locale: field.enum(…) })`のデータになりました。受け付けたロケールを今のロケールにするのはフレームワークです。
- 型の`StandardSchemaLike`（router）と`LocaleParamsSchema`（i18n）はなくなりました。

zodでできた次のことは、宣言ではできません。

- 値の変換（大文字にする、`Date`にする）
- 関数による検査
- 非同期の検査

日付は`'YYYY-MM-DD'`の文字のまま読みます。`fallback.tsx`の殻ではページの`params`が走りません。ブラウザでURLの値を確かめるときは、同じスキーマで読み直す代わりに、記事をURLの綴りで引きます。

移行:

- `z.object({ id: z.coerce.number().int().positive() })`は`field.object({ id: field.integer({ min: 1 }) })`です。
- 環境変数が無いときは`default`を、無ければ種類の空の値（文字は`''`、真偽は`false`、ほかは`undefined`）を読みます。止めたいときは`required: true`を付けます。
- 文字の種類（`string`、`url`など）では、空の変数（`NAME=`）を空の文字として読みます。空を拒むのは`required: true`だけで、`minLength`は空の文字を拒みません（HTMLの`minlength`と同じです）。数や真偽の種類では、空の変数は無いものとして読みます。
- `[locale]`のレイアウトの`export const { paramsSchema } = locales`は、`export const params = locales.params`と書きます。
