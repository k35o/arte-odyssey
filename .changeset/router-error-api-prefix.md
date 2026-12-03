---
'@k8ordo/router': patch
---

開発者に向けたエラー文を、拒んだAPIの名前で始まる形にそろえました。

- `defineRoutes`が表を拒むエラーは、`defineRoutes: route pattern "/x" is declared twice`のように`defineRoutes:`で始まります。
- `href`と、`bindParams`が返す`href`のエラーは、`href: "/products/:id" needs a value for ":id"`のように`href:`で始まります。`/*`を渡したときの文は`href: "/*" is a wildcard, which matches pathnames but names none`です。
- `<Router>`の外で使ったときの文は、`Outlet: no <Router> above it — …`、`usePathname: no <Router> above it, and no page rendered by @k8ordo/framework around it`、`useRoute: no matched <Router> above it — …`です。
- `useParams`は、`<Router>`の外では`useRoute`ではなく自分の名前で始まる`useParams: no matched <Router> above it — …`を投げます。別のパターンのページの中で呼んだときの文は、`useParams: asked for the params of "/products/:id" under a page of "/products"`です。

エラー文を文字列で照らし合わせているテストは、新しい文に合わせてください。
