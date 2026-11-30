---
'@k8ordo/ui': patch
---

AIチャットの参照が写して使うよう案内している`MappedPart`で、AI SDKのパートに無いことがある値を`| undefined`にしました。写した型が、`exactOptionalPropertyTypes`を有効にしたアプリケーションでも型検査を通ります。
