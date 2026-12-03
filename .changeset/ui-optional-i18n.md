---
'@k8ordo/ui': minor
---

`@k8ordo/i18n`を任意のpeerにしました。入れていないアプリでも動き、コンポーネントが自分で表示する文言は英語になります。入れてロケールの一覧を定義すると、これまでどおり現在のロケールに従います。`@k8ordo/ui`は`@k8ordo/i18n`をimportせず、一覧が決める現在のロケールだけを読みます。

`registerMessages`のロケールの型は`string`になりました。`@k8ordo/i18n`の`Register`に頼らずに書けます。BCP 47のタグでない値は`registerMessages: "en_US" is not a BCP 47 language tag`のエラーになります。辞書の無いロケールで表示したときのエラーは`getMessages: no built-in text for "fr" — …`で始まるようにしました。

移行: 英語だけで使うアプリは、`@k8ordo/i18n`をアンインストールできます。ほかの言語で表示するアプリは変更不要です。
