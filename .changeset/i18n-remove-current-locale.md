---
"@k8ordo/i18n": major
---

`currentLocale()`と`parseAcceptLanguage()`を公開から外しました。どちらも、同じことをする別の書き方があったためです。

移行:

- `currentLocale()`は、アプリの集合の`locales.getLocale()`で読みます。集合の型が付き、`null`になりません。集合を定義していない環境で`null`を返す読み方は、`@k8ordo/ui`と`@k8ordo/form`が内部で使うだけになりました。
- `parseAcceptLanguage(request.headers.get('accept-language'))`を`negotiate`に渡していたところは、`locales.negotiateRequest(request)`で選びます。ヘッダーの読み方は同じで、訪問者が前に選んだロケールは`chosen`で先に試せます。
