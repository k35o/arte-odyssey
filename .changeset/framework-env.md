---
'@k8ordo/framework': minor
---

アプリが読む環境変数を`src/env.ts`で宣言できるようにしました。`server`と`client`の2つのStandard Schemaをexportすると、両モードで次のように読めます。

- サーバーの変数は、新しい入口`@k8ordo/framework/env`の`env`から読みます。中身は`server`スキーマが作った値です。ハンドラが動かすコードからだけ読め、ブラウザが読み込むモジュールからimportすると、ビルドと`vite dev`がそのモジュールを名指しして止めます。
- 公開の変数はViteの`import.meta.env`のままで、`client`スキーマが作った値がビルドに書き込まれます。`z.coerce.number()`なら、ブラウザでも数値です。
- `.k8ordo/register.gen.ts`が`env`と`import.meta.env`に型を付け、宣言していない公開の変数を読むと型エラーになります。生成した型が無いとき（`server`をexportしていない、`.k8ordo/`を生成していない、tsconfigの`include`から漏れている）は、`env`から読む名前がすべて`no server schema is registered`の型エラーになります。

`vite dev`と静的ビルドは`.env`ファイルも読みます。serverモードのビルドは、ハンドラを読み込むときに`process.env`だけを読み、スキーマに合わなければ起動しません。どのエラーにも値は出しません。
