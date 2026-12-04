---
'@k8ordo/state': major
'@k8ordo/framework': minor
---

サーバーで読んだ値を`useAppState`に中継する`initialUrl`と`initialCookie`をなくし、リクエストそのものを`StateSeed`で渡すようにしました。`StateSeed`の下のどの状態も、最初の描画（サーバーの描画と、それを引き継ぐハイドレーション）から、リクエストのsearchとCookieの値を表示します。

```tsx
// app/layout.tsx（Next.js）
<StateSeed cookies={await cookies()}>{children}</StateSeed>

// app/products/page.tsx
const search = await searchParams;
return (
  <StateSeed search={search}>
    <Filters />
  </StateSeed>
);

// Filters の中
const [{ q }] = useAppState(listState);
```

- `StateSeed`はServer Componentで描きます。ブラウザに渡るのは、searchの文字と、Cookieの状態が書いた`k8ordo-state.`で始まるCookieだけです。セッションのCookieなど、ほかのCookieはページに書かれません。
- ページの`StateSeed search`は、レイアウトの`StateSeed cookies`に重なります。
- `@k8ordo/framework`のserverモードでは、frameworkがすべてのページに同じものを渡すので、アプリは`StateSeed`を書きません。`search`をexportしていないページの状態も、サーバーの描画からURLの値を表示します。staticモードはリクエストが無いので、これまでどおり既定値で描きます。

移行: `useAppState(def, { initialUrl })`と`useAppState(def, { initialCookie })`の2つ目の引数を消し、値を渡していたpropsも消します。frameworkのserverモードでは、それだけで済みます。Next.jsなどでは、`initialUrl`に渡していたページの`searchParams`を`<StateSeed search>`に、`parseCookies`に渡していた`cookies()`を`<StateSeed cookies>`に渡します。
