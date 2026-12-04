---
'@k8ordo/framework': minor
---

アプリが読む環境変数を`src/env.ts`で宣言できるようにしました。`server`と`client`の2つの宣言（`@k8ordo/field`の`field.object({ … })`）をexportすると、両モードで次のように読めます。

- サーバーの変数は、新しい入口`@k8ordo/framework/env`の`env`から読みます。中身は`server`の宣言が読んだ値です。ハンドラが動かすコードからだけ読め、ブラウザが読み込むモジュールからimportすると、ビルドと`vite dev`がそのモジュールを名指しして止めます。
- 公開の変数はViteの`import.meta.env`のままで、`client`の宣言が読んだ値がビルドに書き込まれます。`field.integer()`なら、ブラウザでも数値です。
- `.k8ordo/register.gen.ts`が`env`と`import.meta.env`に型を付け、宣言していない公開の変数を読むと型エラーになります。生成した型が無いとき（`server`をexportしていない、`.k8ordo/`を生成していない、tsconfigの`include`から漏れている）は、`env`から読む名前がすべて`no server declaration is registered`の型エラーになります。

`vite dev`と静的ビルドは`.env`ファイルも読みます。serverモードのビルドは、ハンドラを読み込むときに`process.env`だけを読み、宣言に合わなければ起動しません。どのエラーにも値は出しません。
