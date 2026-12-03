---
'@k8ordo/router': minor
---

テスト用の入口`@k8ordo/router/testing`を足しました。`resetRouter()`は、routerが文書の中で覚えているものを消します。履歴エントリごとの離れたときの位置（`sessionStorage`の写しも含む）と、読み込み中のpathnameです。後者は、ページが届く前に`<Router>`をアンマウントすると残り、次のテストの`usePendingPathname()`がその値を返していました。
