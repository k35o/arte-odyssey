---
"@k8ordo/router": major
---

型の無い`useRoute()`をなくしました。`<Router>`の下のページは、`useParams(pattern)`で型の付いたparamを読みます。同じことを2通りに書けないようにするためです。

移行: 1つのページの中では`useParams`に自分のパターンを渡します。複数のページで使い回すコンポーネントは、`useMatch(pattern)`でそのページが開いているかとparamを調べます。

```ts
const { id } = useParams('/products/:id');
const product = useMatch('/products/:id');
```
