---
"@k8ordo/effects": minor
---

`useWindowEvent`と`useDocumentEvent`が、1つ目の引数に`null`を受け取るようになりました。`null`の間はリスナーを登録しません。ほかのhookと同じく、止めるときは最初の引数を`null`にします。
