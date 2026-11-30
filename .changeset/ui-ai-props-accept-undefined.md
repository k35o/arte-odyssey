---
'@k8ordo/ui': patch
---

`ToolInvocation`の`errorText`と`approval`、`Attachment.Item`の`filename`、`Source.Item`の`href`と`title`に`undefined`を渡せるようにしました。`undefined`は渡さなかったときと同じで、AI SDKのパートから読んだ値を、無いかもしれないまま`errorText={part.errorText}`のように渡せます。

これまでは型が`undefined`を受けず、`exactOptionalPropertyTypes`を有効にしたプロジェクトでは、値が無いときにpropsごと三項演算子で分ける必要がありました。実行時の扱いは変わりません。
