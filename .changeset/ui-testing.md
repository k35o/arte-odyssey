---
'@k8ordo/ui': minor
---

テスト用の入口`@k8ordo/ui/testing`を足しました。`resetMessageRegistry()`は、`registerMessages`で登録した辞書をすべて消し、コンポーネントの文言を組み込みの`ja`と`en`に戻します。ロケールの一覧は`@k8ordo/i18n/testing`の`resetLocaleRegistry()`で消します。
