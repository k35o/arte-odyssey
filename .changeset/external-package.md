---
'@k8ordo/external': minor
---

`@k8ordo/external`を追加しました。Reactの外にあるシステムとの同期を扱うパッケージで、アプリのコンポーネントが`useEffect`を書かずに済むようにします。

- ブラウザの状態：`useOnline`、`useFullscreen`、`useScrollDirection`。サーバーの描画とhydrateの描画ではサーバーの値を返すので、hydrateの食い違いは起きません。
- `window`と`document`のイベント：`useWindowEvent`と`useDocumentEvent`。
- ほかのタブ：`useBroadcastChannel`。受け取った値は、必須の`parse`を通してから`onMessage`に渡します。
- 時計：`useInterval`、`useTimeout`、`useAnimationFrame`。`useTimeout`は待ち直す`restart`を返し、`useAnimationFrame`は描画のフレームごとに呼びます。
- 繰り返しの問い合わせ：`usePolling`。次に呼ぶまでの間隔は`poll`の返り値で決めます。
- ブラウザで読む値：`defineResource`と`useResource`。`use()`とSuspenseで読み、サーバーでは最も近い`<Suspense>`のfallbackを描きます。テストの後片付けには`@k8ordo/external/testing`の`resetResources()`を使います。

渡す関数は、どれも呼ばれる時点の最新の描画のものです。どのhookも、つながる相手のシステムを名前で示します。`useMount`のように相手を示さないhookは、名前を変えた`useEffect`になるので入れていません。ハイドレーションが済んだかを返すhookも入れていません。ブラウザでしか描画できない部分は、React 19.3の`use(browser())`（`react-dom`）と`<Suspense>`で描画します。
