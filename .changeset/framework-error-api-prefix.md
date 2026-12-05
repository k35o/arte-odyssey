---
'@k8ordo/framework': patch
---

開発者に向けたエラー文を、拒んだAPIやファイルの名前で始まる形にそろえました。

- ビルドと`vite dev`が設定やルートを拒む文は`framework:`で始まります。たとえば`framework: routes/ is not a valid pathname space:`、`framework: the pages are served under Vite's base, so base has to be a path from the root, like '/docs/' — got './'`です。設定を読んだときの`site`の文は`framework() under mode: 'static' needs site, …`です。
- `guard.ts`、`route.ts`、`redirect.ts`、`paths.ts`の書き方の誤りは、`guard.ts: a guard ends the request with …`のようにファイルの種類で始まります。
- ページの描画中に呼んだ`redirect()`は`redirect: it ends what answers the request, …`、cookieの名前や属性の誤りは`cookies().set: "a b" cannot be a cookie name — …`です。
- `src/env.ts`の宣言と環境の文は`src/env.ts: the environment does not satisfy the server declaration:`のように、`env`の読み方の誤りは`env: …`で、ブラウザが読み込むモジュールからの`@k8ordo/framework/env`のimportは`@k8ordo/framework/env: it holds the server's environment, …`で始まります。

エラー文を文字列で照らし合わせているテストは、新しい文に合わせてください。
