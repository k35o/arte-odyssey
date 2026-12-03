---
'@k8ordo/i18n': minor
---

テスト用の入口`@k8ordo/i18n/testing`を足しました。`resetLocaleRegistry()`は、`defineLocales`が`globalThis`に登録したロケールの一覧と、サーバーで現在のロケールを持つストレージを消します。続くコードは一覧を定義していないアプリと同じになり、`message()`はエラーになって、`currentLocale()`は`null`を返します。`paramsSchema`が入れたロケールもストレージごと消えます。
