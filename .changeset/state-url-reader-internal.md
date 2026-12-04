---
'@k8ordo/state': major
'@k8ordo/framework': patch
---

`urlReader`を`@k8ordo/state`の入口から外し、`@k8ordo/framework`が生成するルート表のための`@k8ordo/state/internal`に移しました。`search`をexportしたページのクエリを読むのはframeworkの仕事で、アプリが`url`の宣言だけを読む場面はありません。アプリが読むのは定義の`parseUrl`です。

移行: `urlReader(listState.url)`を呼んでいたコードは、定義の`listState.parseUrl`を使います。
