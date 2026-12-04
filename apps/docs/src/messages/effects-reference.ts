import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/effects`と`@k8ordo/effects/testing`がexportするフックと関数、型の一覧です。',
  en: 'Everything `@k8ordo/effects` and `@k8ordo/effects/testing` export: the hooks, the functions and the types.',
});

export const onlineSummary = message({
  ja: 'ブラウザがネットワークにつながっているかを`navigator.onLine`で返します。`online`と`offline`のイベントで更新します。',
  en: 'Whether the browser has a network connection, as `navigator.onLine` says, following its `online` and `offline` events.',
});

export const onlineReturns = message({
  ja: '`navigator.onLine`の値です。サーバーとハイドレーションの描画では`true`です。',
  en: 'The value of `navigator.onLine`, and `true` on the server and while hydrating.',
});

export const fullscreenSummary = message({
  ja: 'いずれかの要素が全画面かどうかと、ページ全体の全画面を切り替える関数を返します。',
  en: 'Whether any element is fullscreen, and a function that puts the whole page fullscreen or leaves.',
});

export const fullscreenReturns = message({
  ja: '1つ目は、いずれかの要素が全画面かどうかです。サーバーとハイドレーションの描画では`false`です。2つ目は、`true`で`<html>`を全画面にし、`false`で全画面を終える関数です。',
  en: 'First, whether any element is fullscreen, `false` on the server and while hydrating. Second, a function that puts `<html>` fullscreen with `true` and leaves with `false`.',
});

export const fullscreenCaveats = [
  message({
    ja: '2つ目の関数は、ブラウザのPromiseを返します。クリックやキー入力の外で呼ぶと、ブラウザが拒んでrejectされます。',
    en: 'The function returns the browser’s promise, which rejects when the browser refuses, as it does outside a click or a key press.',
  }),
  message({
    ja: 'すでに`<html>`が全画面のときの`true`と、全画面でないときの`false`は何もしません。',
    en: '`true` while `<html>` is already fullscreen, and `false` while nothing is, do nothing.',
  }),
] as const;

export const scrollSummary = message({
  ja: 'ページが最後に縦にスクロールした向きを返します。',
  en: 'Which way the page last scrolled vertically.',
});

export const scrollThreshold = message({
  ja: 'ページの先頭からこのピクセル数以内では、下へのスクロールで向きを変えません。',
  en: 'Scrolling down within this many CSS pixels of the top leaves the direction as it was.',
});

export const scrollReturns = message({
  ja: "`'up'`か`'down'`です。向きがまだ無いときと、サーバーとハイドレーションの描画では`null`です。",
  en: "`'up'` or `'down'`. `null` until the page has scrolled, and on the server and while hydrating.",
});

export const scrollCaveats = [
  message({
    ja: '同じ`threshold`で呼んだコンポーネントは、1つの記録を読みます。',
    en: 'Every component that asks with the same `threshold` reads one record.',
  }),
  message({
    ja: '負の数や有限でない`threshold`は、`useScrollDirection: threshold must be a non-negative number of pixels`で始まるエラーになります。',
    en: 'A negative or non-finite `threshold` throws an error starting with `useScrollDirection: threshold must be a non-negative number of pixels`.',
  }),
] as const;

export const windowEventSummary = message({
  ja: 'コンポーネントがマウントされている間、`window`が受け取る`type`のイベントごとに`handler`を呼びます。',
  en: 'Calls `handler` with each `type` event `window` receives while the component is mounted.',
});

export const documentEventSummary = message({
  ja: 'コンポーネントがマウントされている間、`document`が受け取る`type`のイベントごとに`handler`を呼びます。',
  en: 'Calls `handler` with each `type` event `document` receives while the component is mounted.',
});

export const eventType = message({
  ja: '受け取るイベントの種類です。変わると、リスナーを登録し直します。`null`の間は何も受け取りません。',
  en: 'The kind of event. When it changes, the listener is added again; `null` listens to nothing.',
});

export const eventHandler = message({
  ja: 'イベントごとに呼ぶ関数です。呼ばれるのは、いつも最新の描画のものです。',
  en: 'Called with each event, the latest render’s handler each time.',
});

export const eventCaveats = [
  message({
    ja: '要素のイベントには使いません。その要素の`on*`のpropか、ref callbackで書きます。',
    en: 'Not for an element’s own events: use its `on*` prop, or a ref callback.',
  }),
] as const;

export const channelSummary = message({
  ja: 'コンポーネントがマウントされている間、`name`という名前の`BroadcastChannel`に参加します。',
  en: 'Joins the `BroadcastChannel` called `name` while the component is mounted.',
});

export const channelName = message({
  ja: 'チャンネルの名前です。`null`ならどのチャンネルにも参加しません。',
  en: 'The channel’s name. `null` joins nothing.',
});

export const channelParse = message({
  ja: '受け取ったデータをメッセージにする関数です。`undefined`を返すと捨てます。省略できません。',
  en: 'Turns what arrived into a message, or returns `undefined` to drop it. Required.',
});

export const channelOnMessage = message({
  ja: '`parse`が受け入れたメッセージごとに呼ぶ関数です。呼ばれるのは最新の描画のものです。',
  en: 'Called with each message `parse` accepts, the latest render’s each time.',
});

export const channelReturns = message({
  ja: 'ほかのタブにメッセージを送る関数です。参加していないときは何も送りません。',
  en: 'A function that posts to the other tabs. While joined to nothing, it sends nothing.',
});

export const channelCaveats = [
  message({
    ja: '送ったタブ自身は、自分のメッセージを受け取りません。',
    en: 'A tab never receives its own messages.',
  }),
] as const;

export const intervalSummary = message({
  ja: 'コンポーネントがマウントされている間、`ms`ミリ秒ごとに`callback`を呼びます。',
  en: 'Calls `callback` every `ms` milliseconds while the component is mounted.',
});

export const timerCallback = message({
  ja: '呼ぶ関数です。呼ばれるのは最新の描画のものです。',
  en: 'What to call, the latest render’s each time.',
});

export const intervalMs = message({
  ja: '間隔のミリ秒です。`null`で止まり、値が変わると数え直します。',
  en: 'The interval in milliseconds. `null` stops it, and a new value starts the count again.',
});

export const intervalCaveats = [
  message({
    ja: '負の数や`Infinity`、`NaN`は、`useInterval: ms must be a non-negative number of milliseconds or null`で始まるエラーになります。',
    en: 'A negative, infinite or `NaN` `ms` throws an error starting with `useInterval: ms must be a non-negative number of milliseconds or null`.',
  }),
] as const;

export const timeoutSummary = message({
  ja: 'マウントから`ms`ミリ秒後に`callback`を一度だけ呼びます。',
  en: 'Calls `callback` once, `ms` milliseconds after the component mounts.',
});

export const timeoutMs = message({
  ja: '待つミリ秒です。`null`で取り消します。',
  en: 'The wait in milliseconds. `null` cancels it.',
});

export const timeoutReturns = message({
  ja: '`restart`です。呼んだ時点から待ち直し、コンポーネントを再描画します。',
  en: '`restart`, which starts the wait again from now and re-renders the component.',
});

export const timeoutCaveats = [
  message({
    ja: 'その前にアンマウントされたときは呼びません。',
    en: 'It is not called if the component unmounts first.',
  }),
  message({
    ja: '負の数や`Infinity`、`NaN`は、`useTimeout:`で始まるエラーになります。',
    en: 'A negative, infinite or `NaN` `ms` throws an error starting with `useTimeout:`.',
  }),
] as const;

export const frameSummary = message({
  ja: 'コンポーネントがマウントされている間、ブラウザが描画するフレームの前ごとに`callback`を呼びます。',
  en: 'Calls `callback` before every frame the browser paints while the component is mounted.',
});

export const frameCallback = message({
  ja: '呼ぶ関数です。フレームの時刻を受け取ります。呼ばれるのは最新の描画のものです。',
  en: 'What to call, with the frame’s timestamp. The latest render’s each time.',
});

export const frameRunning = message({
  ja: '呼ぶかどうかです。`false`で止まります。',
  en: 'Whether to call it. `false` stops it.',
});

export const pollingSummary = message({
  ja: 'マウントしたときに`poll`を呼び、`poll`が返したミリ秒のあとにもう一度呼びます。`null`を返すまで繰り返します。',
  en: 'Calls `poll` once the component mounts, then again as many milliseconds later as it resolves to, until it resolves to `null`.',
});

export const pollingKey = message({
  ja: 'ポーリングをやり直すきっかけの値です。変わると実行中の`poll`を中断して始め直し、`null`で止まります。',
  en: 'What polling restarts on. A new key aborts the call in flight and starts again, and `null` stops polling.',
});

export const pollingPoll = message({
  ja: '問い合わせる関数です。次に呼ぶまでのミリ秒か、終えるなら`null`を返します。呼ばれるのは最新の描画のものです。',
  en: 'Asks once, and resolves to the milliseconds until the next call, or `null` to stop. The latest render’s each time.',
});

export const pollingCaveats = [
  message({
    ja: '`poll`がrejectされるか、負の数や有限でない数を返すと、ポーリングは止まります。次の描画でコンポーネントがそのエラーで失敗します。',
    en: 'A rejected `poll`, or one that resolves to a negative or non-finite number, stops polling, and the component fails with the error in its next render.',
  }),
  message({
    ja: '`signal`は、キーが変わったときとアンマウントのときに中断されます。',
    en: '`signal` is aborted when the key changes and when the component unmounts.',
  }),
] as const;

export const defineSummary = message({
  ja: 'ブラウザで読み込む値を定義します。読み込みはキーごとに1回で、ページを開いている間残ります。',
  en: 'Defines a value that loads in the browser. Each key loads once and is kept for the life of the page.',
});

export const defineLoad = message({
  ja: 'キーの値を読み込む関数です。ブラウザで、描画の途中に呼ばれます。',
  en: 'Loads the value for a key. It runs in the browser, during a render.',
});

export const defineReturns = message({
  ja: '`useResource`に渡すリソースです。',
  en: 'The resource to pass to `useResource`.',
});

export const defineCaveats = [
  message({
    ja: "フックではなく、`'use client'`の無いモジュールからexportしています。Server Componentのモジュールからも定義をimportできます。",
    en: "It is not a hook, and its module has no `'use client'`, so a Server Component’s module can import a definition too.",
  }),
  message({
    ja: '`load`には読み取りだけを書きます。Server Functionは呼びません。',
    en: '`load` only reads. It never calls a Server Function.',
  }),
] as const;

export const useResourceSummary = message({
  ja: 'リソースの`key`の値を`use()`で読みます。値が届くまでサスペンドし、rejectされたらいちばん近いエラーバウンダリが受け取ります。',
  en: 'Reads `resource` for `key` with `use()`. The component suspends until the value arrives, and a rejection goes to the nearest error boundary.',
});

export const useResourceResource = message({
  ja: '`defineResource`で定義したリソースです。',
  en: 'A resource from `defineResource`.',
});

export const useResourceKey = message({
  ja: '読む値のキーです。JSONにして同じになるキーは、同じ値を読みます。',
  en: 'The key to read. Keys that write the same JSON read one entry.',
});

export const useResourceReturns = message({
  ja: '読み込んだ値です。',
  en: 'The loaded value.',
});

export const useResourceCaveats = [
  message({
    ja: '上に`<Suspense>`が必要です。サーバーではいちばん近い`<Suspense>`のfallbackが描画されます。',
    en: 'It needs a `<Suspense>` above it. On the server, the nearest one’s fallback is rendered.',
  }),
  message({
    ja: '新しいキーの読み込み中も前の値を表示するには、`useDeferredValue`のキーを渡すか、`startTransition`の中でキーを変えます。',
    en: 'To keep the old value on screen while a new key loads, pass a key from `useDeferredValue`, or change it inside `startTransition`.',
  }),
] as const;

export const resetSummary = message({
  ja: 'すべてのリソースのキャッシュを空にします。次の読み取りで、どのキーももう一度読み込まれます。',
  en: 'Empties every resource’s cache, so the next read of any key loads it again.',
});

export const resetCaveats = [
  message({
    ja: '同じリソースを読むテストの間で呼びます。',
    en: 'Call it between tests that read the same resource.',
  }),
] as const;

export const channelOptionsSummary = message({
  ja: '`useBroadcastChannel`の2つ目の引数の型です。',
  en: 'The type of `useBroadcastChannel`’s second argument.',
});

export const pollingKeySummary = message({
  ja: '`usePolling`のキーの型です。`Object.is`で比べるので、プリミティブだけを受け取ります。',
  en: 'The type of `usePolling`’s key. It is compared with `Object.is`, so only primitives are accepted.',
});

export const resourceSummary = message({
  ja: '`defineResource`が返すリソースの型です。',
  en: 'The type of the resource `defineResource` returns.',
});

export const resourceRefresh = message({
  ja: 'そのキーをもう一度読み込み、読んでいるコンポーネントを再描画します。`startTransition`の中で呼ぶと、新しい値が届くまで今の値を表示します。まだ誰も読んでいないキーは、読み込みを始めます。',
  en: 'Loads the key again and re-renders the components reading it. Inside `startTransition` they keep the current value on screen until the new one arrives. A key nobody reads yet starts loading.',
});

export const resourceKeySummary = message({
  ja: 'リソースのキーの型です。JSONで書ける値です。',
  en: 'The type of a resource’s key: anything JSON can write.',
});

export const resourceOptionsSummary = message({
  ja: '`defineResource`の引数の型です。',
  en: 'The type of `defineResource`’s argument.',
});

export const scrollDirectionSummary = message({
  ja: '`useScrollDirection`が返す向きの型です。',
  en: 'The type of the direction `useScrollDirection` returns.',
});

export const scrollOptionsSummary = message({
  ja: '`useScrollDirection`の引数の型です。',
  en: 'The type of `useScrollDirection`’s argument.',
});
