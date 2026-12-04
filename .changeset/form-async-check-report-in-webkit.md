---
'@k8ordo/form': patch
---

`useAsyncCheck`に渡した関数が失敗したとき、Safariでは`window`の`error`イベントが中身の無い報告になることがあったのを直しました。`message`が`Script error.`、`error`が`null`、`filename`が空で届き、何が投げられたのかがエラー監視からわかりませんでした。通信の失敗で`fetch`が投げる`TypeError`は毎回そうなり、アプリのコードで作った`Error`もガベージコレクションの後にはそうなることがありました。

投げられたものは、`useAsyncCheck`の中から`reportError`で報告するようにしました。Safariでも、`error`イベントの`error`に投げられたものがそのまま入ります。
