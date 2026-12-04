---
"@k8ordo/framework": major
"@k8ordo/router": major
---

ルートファイルがexportするパラメータの宣言の名前を、`paramsSchema`から`params`に変えました。zodを外したあとも残っていた「schema」という名前を、宣言の語にそろえます。ページが受け取るpropの`params`と同じ名前で、ページがexportする`search`と受け取る`search`と同じ並びです。

```tsx
// src/routes/products/[id]/page.tsx
export const params = field.object({ id: field.integer({ min: 1 }) });

export default function ProductPage({
  params: { id },
}: PageProps<'/products/:id'>) {
  return <h1>{id}</h1>;
}
```

ページは`params`を`{ params: { id } }`と1段深く分割代入して受け取ります。`{ params }`と受け取ると、exportした`params`と同じ名前の変数になり、`no-shadow`のlintに当たります。

- `field.object(…)`でないものを`params`としてexportすると、`params: a route file exports … as params, …`のエラーになります。
- routerの型`ParamsSchemaFor`は`ParamsDeclarationFor`になりました。`SchemaOutput`はなくなりました。宣言が読む値の型は`ValueOf`で表します。`ParsedParams`と`ParsedParamsMap`の型引数の名前も`Declarations`に変えています。
- 生成する`.k8ordo/routes.gen.ts`の`paramSchemas`、`ParamSchemas`、`catchAllSchemas`、`PathsSchemas`、`SchemaChecks`は、`paramDeclarations`、`ParamDeclarations`、`catchAllDeclarations`、`PathsDeclarations`、`ParamsChecks`になりました。
- 静的ビルドのエラー文の`a params schema`は、`a params declaration`になりました。

移行: `export const paramsSchema = …`を`export const params = …`に書き換えます。`[locale]`のレイアウトは`export const params = locales.paramsSchema;`です。
