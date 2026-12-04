---
"@k8ordo/framework": patch
"@k8ordo/router": patch
---

同じことの書き方が2通りあったところを、ガイドで1つに決めました。型と動きは変えていません。

- ルートファイルのpropsは、`PageProps`と`LayoutProps`で書きます。その場で`{ params: … }`と書く例はなくしました。`error.tsx`は`ErrorProps`、`route.ts`は`RouteContext`です。
- ルート表にあるURLは、`fetch()`で読む`route.ts`のものも`href`で作ります。`withBase`は、`public/`のファイルのような表の外のパスだけに使います。
