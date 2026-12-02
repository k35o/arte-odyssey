---
'@k8ordo/router': minor
---

ルート表を`Register`に登録していないとき、パターンを受け取る型が理由を書いた型エラーになるようにしました。これまでは`RegisteredPattern`と`RegisteredNavigablePattern`が`/`で始まる任意の文字列に戻り、`href`、`useParams`、`useMatch`、`matchPath`、`PageProps`、`RouteContext`がどのパターンも受け付けていました。`@k8ordo/framework`で`.k8ordo/`を生成し忘れたときや、tsconfigの`include`から漏れたときも、表と照合されないまま型検査が通っていました。

いまは、パターンを渡したところが次の型エラーになります。

```
Argument of type '"/products"' is not assignable to parameter of type '"@k8ordo/router: no route table is registered; declare Register.routes, or under @k8ordo/framework generate .k8ordo/ and include it in tsconfig"'.
```

キーがリテラルでない表を登録したときも、`Register.routes is not a literal table`の型エラーになります。`routes: Routes`と書いたときや、子の表を``Record<`/${string}`, RouteNode>``と型付けしたときです。検査を外して広い型で使う方法はありません。

移行: `Register`を拡張していなかったアプリは、`defineRoutes`が返した表を登録します。

```ts
declare module '@k8ordo/router' {
  interface Register {
    routes: typeof routes;
  }
}
```

`@k8ordo/framework`のアプリは、`k8ordo generate`か`vite dev`、ビルドで`.k8ordo/`を生成し、tsconfigの`include`に`.k8ordo/**/*.ts`を書きます。表に無いパターンで`href`を呼んでいたテストは、テストが使うパターンを並べた表を登録します。
