---
'@k8ordo/ui': major
---

`Button`と`IconButton`は、`href`を渡したときに`target`と`rel`を受け取らず、代わりに`openInNewTab`を受け取るようにしました。`Anchor`と`Card`と同じく、`target="_blank"`と`rel="noopener noreferrer"`を付けます。新しいタブで開くことは、組み込みの文言（`opensInNewTab`）でリンクの名前に足します。`Button`は見えない文言を中身に足し、`IconButton`は`label`の後ろに足します。`renderAnchor`には`target`と`rel`も渡します。

移行: `target="_blank"`と`rel`を消して、`openInNewTab`を渡します。
