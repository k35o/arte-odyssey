---
'@k8ordo/framework': minor
---

`@k8ordo/framework/vite`に`scriptHash(text)`を足しました。アプリ自身のインラインスクリプトの本文から、CSPのソースの形（`'sha256-…'`）のハッシュを返します。staticモードの`csp`には、`@k8ordo/color-scheme`の`colorSchemeScriptHash()`と並べて`await scriptHash(densityScript)`のように書けます。

`scriptHash()`は改行をブラウザと同じく数え、CR LFを1つのLFとしてハッシュにします。CR LFのファイルから読んだ本文も、ページで動くスクリプトと同じハッシュになります。
