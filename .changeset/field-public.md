---
'@k8ordo/field': major
'@k8ordo/color-scheme': major
'@k8ordo/i18n': major
'@k8ordo/router': major
---

値の宣言を`@k8ordo/field`として公開しました。`field`のimport元は、どのファイルでも`@k8ordo/field`の1つです。`@k8ordo/state`、`@k8ordo/form`、`@k8ordo/framework`は`field`を出さず、宣言を受け取るだけになりました。

```ts
import { field } from '@k8ordo/field';
import type { ValuesOf } from '@k8ordo/field';
import { defineForm } from '@k8ordo/form';
import { definePageState } from '@k8ordo/state';

export const listState = definePageState('list', {
  url: {
    q: field.string({ maxLength: 100 }),
    page: field.integer({ min: 1, default: 1, messages: { rangeUnderflow: '1以上' } }),
  },
});
export const listForm = defineForm({ fields: listState.url });
export type List = ValuesOf<typeof listState.url>;
```

- `field`は、`password`、`file`、`required`、`messages`を含むすべての種類とオプションを持つ1つのビルダーです。
- 受け取るパッケージは、その置き場所に置けない宣言を、定義の時点で名前を挙げて拒みます。書いたとおりの宣言なら型エラーにもなります。stateは`password`と`file`と`required`を、urlのほかでは`messages`を拒みます。formは既定値が`true`の`boolean`を拒みます。frameworkのparamと環境変数は`password`と`file`と`messages`を拒みます。
- urlの宣言に書いた`messages`は、その宣言を欄にしたGETフォームが出します。
- `@k8ordo/field`は、`@k8ordo/state`、`@k8ordo/form`、`@k8ordo/framework`、`@k8ordo/router`、`@k8ordo/i18n`、`@k8ordo/color-scheme`の必須のpeerです。各パッケージに同梱していた写しはなくなりました。
- 宣言を自分で読む`read`、URLに書く文字列を作る`write`、拒んだ理由を値を書かずに英語で説明する`explain`も、`@k8ordo/field`から出します。
- 文言の型`Message`（文字列か、文字列を返す関数）は公開の型から外しました。`@k8ordo/i18n`の`Message`と名前がぶつかるためです。欄ごとの文言の型は`FieldMessages`です。

移行:

- `field`と宣言の型（`ValuesOf`、`ValueOf`、`Field`など）を、`@k8ordo/state`、`@k8ordo/form`、`@k8ordo/framework`からではなく`@k8ordo/field`からimportします。
- `@k8ordo/field`をインストールします。
- `StateBuilders`、`FormBuilders`、`TextBuilders`はなくなりました。`field`の型は`Builders`です。
