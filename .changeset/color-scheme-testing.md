---
"@k8ordo/color-scheme": minor
---

テスト用の入口`@k8ordo/color-scheme/testing`を足しました。`resetColorScheme()`は、テストの間で文書を初めて訪れたときの状態に戻します。保存した選択と`<html>`の`dark`クラス、インラインスクリプトが書いたtheme-colorの`<meta>`を消し、好みのストアがある`@k8ordo/state`のレジストリを空にします（ほかのstateのストアも消えます）。これまでテストで書いていた`localStorage.clear()`、クラスの取り外し、`resetStateRegistry()`の3つは、これ1つで済みます。
