---
'@k8ordo/form': major
---

`registerMessages(locale, messages)`の`locale`の型を、`string`から`@k8ordo/i18n`の`RegisteredLocale`にしました。アプリのロケールの集合に無いロケールの文言を登録すると、型エラーになります。`@k8ordo/i18n`は任意のpeerのままで、formは型だけを読みます。実行時の検査（BCP 47でないタグを拒む）は変わりません。

移行: `@k8ordo/i18n`の`Register`に`locale`を宣言していれば、何もしなくて構いません。`@k8ordo/framework`は`src/i18n.ts`から生成します。集合に無いロケールを渡していた呼び出しは、集合に足すか、呼び出しを消します。
