---
'@k8ordo/form': minor
---

テスト用の入口`@k8ordo/form/testing`を足しました。`resetMessages()`は、`registerMessages`で登録した辞書をすべて忘れ、formの文言を組み込みの`ja`と`en`に戻します。登録は`globalThis`に残るので、テストの間で消すのに使います。
