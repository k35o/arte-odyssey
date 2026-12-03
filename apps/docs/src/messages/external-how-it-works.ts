import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/external`がブラウザとの同期をいつ、どこで行うかと、保証することとしないことが分かります。',
  en: 'When and where `@k8ordo/external` synchronizes with the browser, and what it does and does not guarantee.',
});

export const snapshotsTitle = message({
  ja: '値を返すフック',
  en: 'Value hooks',
});

export const snapshotsBrowserCallout = message({
  ja: 'ブラウザで読む値',
  en: 'Read in the browser',
});

export const snapshotsServerCallout = message({
  ja: 'サーバーとハイドレーションで読む値',
  en: 'Read on the server and while hydrating',
});

export const snapshotsStore = message({
  ja: '値を返す3つのフックは、Reactの`useSyncExternalStore`で作っています。3つ目の引数は、サーバーの描画とハイドレーションの描画で使う値です。',
  en: 'The three value hooks are built on React’s `useSyncExternalStore`. Its third argument is the value for the server render and the hydration render.',
});

export const snapshotsAfter = message({
  ja: 'ハイドレーションが終わると、Reactはすぐにもう一度描画し、2つ目の引数でブラウザの値を読みます。ハイドレーションのあとにマウントしたコンポーネントは、最初の描画から2つ目の引数を使います。',
  en: 'Once hydrated, React renders again straight away and reads the browser’s value from the second argument. A component mounted after hydration uses the second argument from its first render.',
});

export const effectsTitle = message({
  ja: '購読の始まりと終わり',
  en: 'When subscriptions start and stop',
});

export const effectsLatestCallout = message({
  ja: 'いつも最新のハンドラを呼ぶ',
  en: 'Always calls the latest handler',
});

export const effectsTypeCallout = message({
  ja: '`type`が変わったときだけ登録し直す',
  en: 'Added again only when `type` changes',
});

export const effectsMount = message({
  ja: 'イベントとチャンネル、タイマー、ポーリングはコンポーネントのeffectで始まります。effectはサーバーでは動かないので、サーバーでは何も購読しません。',
  en: 'Events, channels, timers and polls start in the component’s effect. Effects do not run on the server, so nothing subscribes there.',
});

export const effectsUnmount = message({
  ja: 'アンマウントすると、effectの後始末で止まります。リスナーは`AbortController`でまとめて外します。',
  en: 'On unmount, the effect’s cleanup stops them. Listeners are removed together through an `AbortController`.',
});

export const effectsLatest = message({
  ja: 'ハンドラやコールバックは`useEffectEvent`で包んでいます。effectの依存は`type`や`name`、`ms`、`running`、`key`だけです。コールバックが変わっても、購読はやり直しません。',
  en: 'Handlers and callbacks are wrapped in `useEffectEvent`, and the effect depends only on `type`, `name`, `ms`, `running` or `key`. A new callback never restarts the subscription.',
});

export const scrollTitle = message({
  ja: 'スクロールの記録',
  en: 'The scroll record',
});

export const scrollShared = message({
  ja: '`useScrollDirection`は、`threshold`の値ごとに記録を1つ持ちます。最初のコンポーネントが購読したときに`scroll`イベントのリスナーを登録し、最後のコンポーネントが購読をやめたときに外します。',
  en: '`useScrollDirection` keeps one record per `threshold`. The first component to subscribe adds the `scroll` listener, and the last one to unsubscribe removes it.',
});

export const scrollStart = message({
  ja: '記録は、作られた時点の`window.scrollY`から数え始めます。向きが決まるまでの値は`null`です。',
  en: 'A record counts from `window.scrollY` when it is made, and is `null` until a direction is set.',
});

export const pollingTitle = message({
  ja: 'ポーリングの流れ',
  en: 'A round of polling',
});

export const pollingRound = message({
  ja: '1回のポーリングでは`poll`を呼び、返った値を確かめてから、その時間だけ`setTimeout`で待ちます。キーが変わるかアンマウントすると、`AbortController`で中断し、待っているタイマーも止めます。',
  en: 'A round calls `poll`, checks what it resolved to, and waits that long with `setTimeout`. A new key or an unmount aborts it through an `AbortController` and clears the pending timer.',
});

export const pollingFailure = message({
  ja: '`poll`の失敗はstateに入れ、次の描画でコンポーネントがそのエラーで失敗します。中断したあとに起きた失敗は無視します。',
  en: 'A failure of `poll` is put in state, and the component fails with it in the next render. A failure after an abort is ignored.',
});

export const resourcesTitle = message({
  ja: 'リソースのキャッシュ',
  en: 'The resource cache',
});

export const resourcesCache = message({
  ja: 'リソースは、キーを`JSON.stringify`した文字列ごとにPromiseを1つ持ちます。最初に読まれたときに`load`を呼び、そのPromiseを残します。',
  en: 'A resource holds one promise per key, by the key’s `JSON.stringify`. The first read calls `load` and keeps the promise.',
});

export const resourcesRefresh = message({
  ja: '`refresh(key)`はPromiseを新しいものに替え、そのキーを読んでいるコンポーネントを再描画します。描画してから購読するまでの間に替わっていたときも、もう一度描画します。',
  en: '`refresh(key)` replaces the promise and re-renders the components reading that key. A refresh that lands between a render and its subscription re-renders too.',
});

export const resourcesServer = message({
  ja: '`useResource`は最初に`use(browser())`を呼びます。サーバーではそこで止まるので、キャッシュには触れません。',
  en: '`useResource` calls `use(browser())` first. On the server it stops there, so it never touches a cache.',
});

export const guaranteesTitle = message({
  ja: '保証すること',
  en: 'Guarantees',
});

export const guaranteeHydration = message({
  ja: '値を返すフックは、サーバーとハイドレーションの描画でサーバーの値を返し、そのすぐあとの描画からブラウザの値を返します。ハイドレーションの食い違いは起きません。',
  en: 'A value hook returns the server’s value on the server and in the hydration render, and the browser’s value right after. Hydration never mismatches.',
});

export const guaranteeResourceServer = message({
  ja: '`useResource`のサブツリーはサーバーで描画されず、`load`はブラウザでだけ呼ばれます。',
  en: 'A `useResource` subtree is never rendered on the server, and `load` is called in the browser alone.',
});

export const guaranteeLatest = message({
  ja: 'ハンドラと`onMessage`、タイマーのコールバック、`poll`は呼ばれる時点で最新の描画のものです。コールバックが変わっても、何もやり直しません。',
  en: 'Handlers, `onMessage`, timer callbacks and `poll` are the latest render’s when they run. Nothing restarts because a callback changed.',
});

export const guaranteeStop = message({
  ja: 'リスナーとチャンネル、タイマー、ポーリングはマウントで始まってアンマウントで止まります。実行中の`poll`は`signal`で中断されます。',
  en: 'Listeners, channels, timers and polls start when the component mounts and stop when it unmounts. A poll in flight is aborted through its `signal`.',
});

export const guaranteeOnce = message({
  ja: 'リソースの`load`は、`refresh`しない限りキーごとに1回だけ呼ばれます。',
  en: 'A resource’s `load` is called once per key until `refresh`.',
});

export const guaranteeScroll = message({
  ja: '同じ`threshold`の`useScrollDirection`は、どのコンポーネントでも同じ向きを返します。',
  en: '`useScrollDirection` with the same `threshold` returns the same direction in every component.',
});

export const guaranteeRefused = message({
  ja: '負の`threshold`や待ち時間、ポーリングの間隔は、フックの名前で始まるエラーになります。描画のたびにポーリングをやり直すキーは、型エラーになります。',
  en: 'A negative threshold, delay or poll interval throws an error that starts with the hook’s name. A key that would restart polling every render is a type error.',
});

export const nonGuaranteesTitle = message({
  ja: '保証しないこと',
  en: 'Not guaranteed',
});

export const nonGuaranteeMarkup = message({
  ja: '値を返すフックから描画した部分は、その境界のハイドレーションが終わるまでサーバーの値で表示されます。',
  en: 'What a value hook renders shows the server’s value until its boundary has hydrated.',
});

export const nonGuaranteeOnline = message({
  ja: '`useOnline`は`navigator.onLine`を読むだけです。サーバーに接続できるかどうかは確かめません。',
  en: '`useOnline` reads `navigator.onLine` and nothing else. It does not check that a server can be reached.',
});

export const nonGuaranteeFullscreen = message({
  ja: '`setFullscreen`は、ブラウザが拒んだときのrejectを処理しません。',
  en: '`setFullscreen` does not handle the rejection when the browser refuses.',
});

export const nonGuaranteeScroll = message({
  ja: '`useScrollDirection`は、ページ全体の縦のスクロールだけを見ます。要素の中のスクロールは数えません。',
  en: '`useScrollDirection` watches the page’s vertical scroll alone, never a scrolling element inside it.',
});

export const nonGuaranteeChannel = message({
  ja: '`useBroadcastChannel`は、参加する前や`name`が`null`の間に送ったメッセージを残しません。あとから開いたタブは、それまでのメッセージを受け取りません。',
  en: '`useBroadcastChannel` keeps nothing posted before it joins or while `name` is `null`, and a tab opened later receives none of the earlier messages.',
});

export const nonGuaranteePolling = message({
  ja: '`usePolling`は、失敗したあとに自分からやり直しません。タブが隠れている間も止まりません。',
  en: '`usePolling` never retries after a failure on its own, and does not pause while the tab is hidden.',
});

export const nonGuaranteeResource = message({
  ja: 'リソースの値は、古くなっても読み直しません。読み直すのは`refresh`を呼んだときだけで、rejectされたキーもそのまま残ります。',
  en: 'A resource never loads again on its own. Only `refresh` loads a key again, and a rejected key stays rejected until then.',
});
