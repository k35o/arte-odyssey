---
'@k8ordo/framework': minor
---

応答を返したあとも続く処理のために、`@k8ordo/framework/server`に`waitUntil(promise)`を足しました。渡したpromiseが決着するまで、ホストはプロセスや関数を止めません。Vercelの関数は応答が終わると止められるので、利用者が切断したあとも生成を最後まで読んで保存するような処理には、ホストに「まだ終わっていない」と伝える手段が要ります。

- `waitUntil()`は`guard.ts`、`route.ts`、Server Actionのほか、ページの描画の中や、`route.ts`が返したストリームの中からも呼べます。渡したpromiseがrejectしても未処理のrejectionにはならず、ハンドラが`k8ordo: waitUntil() of <メソッド> <パス> failed`の形で1度だけログに出します。`mode: 'static'`では、`/server`のほかの値と同じく断ります。
- ビルドしたハンドラ（`dist/rsc/index.js`）は、第2引数でホストの`waitUntil`を受け取ります（型は`/server`の`HandlerContext`）。ハンドラを自分で呼ぶランタイムは`handler(request, ctx)`のように渡せます。渡さなければ、ホストは決着を待ちません。
- `serve()`の`close()`は、サーバーを閉じたあと、`waitUntil()`に渡されたpromiseがすべて決着するまで解決しません。`node dist/server.js`はSIGTERMで止める前に処理を終えます。
- `vercel()`は、アプリが`waitUntil`をimportしているとき、アプリが入れた`@vercel/functions`の`waitUntil`を関数に束ねてハンドラに渡します。`@vercel/functions`は任意のpeerで、入っていなければimportしているファイルを挙げてビルドを止めます。`waitUntil`を使わないアプリの出力は変わりません。
