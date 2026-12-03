---
'@k8ordo/router': patch
'@k8ordo/state': patch
'@k8ordo/i18n': patch
'@k8ordo/ui': patch
'@k8ordo/framework': patch
---

パッケージ同士の約束を1か所にまとめました。`globalThis`に置く名前、ページの木のpathnameを配るcontext、pathnameの正規化、routerが横取りするナビゲーションの条件、現在のロケールの読み方です。これまでは2つのパッケージがそれぞれ同じ名前や同じ処理を書いていました。今はリポジトリの中の公開しないパッケージに1回だけ書き、各パッケージがビルド時に同梱します。公開APIは変わりません。

挙動が変わるのは次の2点です。

- `@k8ordo/state/testing`の`mountPageUrl`は、`@k8ordo/router`と同じ条件でナビゲーションを横取りします。再読み込み、JavaScriptなしのフォーム送信、ダウンロードはブラウザに任せます。これまではページ内のfragmentへの移動だけを任せていました。
- `notFound()`が投げる値の目印を`Symbol.for('@k8ordo/router/not-found')`に変えました。ほかの`@k8ordo/*`の名前と綴りを揃えたためです。`isNotFound()`は同じ版の`@k8ordo/router`が投げた値を見分けます。
