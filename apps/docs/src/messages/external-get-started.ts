import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/external`をインストールし、オフラインを知らせるヘッダーとキーボードのショートカットを作ります。ブラウザの値を読むフックと、`window`のイベントを受け取るフックを1つずつ使います。',
  en: 'Install `@k8ordo/external`, then build a header that says when the visitor is offline and a keyboard shortcut: one hook that reads the browser, and one that listens to `window`.',
});

export const installTitle = message({
  ja: 'インストール',
  en: 'Install',
});

export const installClient = message({
  ja: "どのフックも`'use client'`のモジュールからexportしています。Client Componentから呼びます。",
  en: "Every hook is exported from a `'use client'` module. Call them from Client Components.",
});

export const headerTitle = message({
  ja: 'ブラウザの値',
  en: 'Reading the browser',
});

export const headerOnlineCallout = message({
  ja: 'サーバーとハイドレーションの描画では`true`',
  en: '`true` on the server and while hydrating',
});

export const headerScrollCallout = message({
  ja: '先頭から64pxの間は下へのスクロールを数えない',
  en: 'Scrolling down within 64px of the top does not count',
});

export const headerHooks = message({
  ja: "`useOnline()`は`navigator.onLine`を読み、`online`と`offline`のイベントで値を更新します。`useScrollDirection()`は、ページが最後にスクロールした向きを`'up'`か`'down'`で返します。",
  en: "`useOnline()` reads `navigator.onLine` and updates on the `online` and `offline` events. `useScrollDirection()` returns which way the page last scrolled, `'up'` or `'down'`.",
});

export const headerHydration = message({
  ja: 'サーバーは訪問者の回線もスクロールも知らないので、サーバーとハイドレーションの描画では`true`と`null`を返します。ブラウザの値に変わるのは、そのすぐあとの描画からです。ハイドレーションの食い違いは起きません。',
  en: 'The server knows neither the visitor’s connection nor the scroll position, so the server render and the hydration render get `true` and `null`. The browser’s values arrive in the render right after, and hydration never mismatches.',
});

export const headerMore = message({
  ja: 'ほかのフックと、それぞれがサーバーで返す値は',
  en: 'The other value hooks, and what each returns on the server, are in ',
});

export const eventsTitle = message({
  ja: '`window`のイベント',
  en: 'Events on `window`',
});

export const eventsLatestCallout = message({
  ja: 'いまの`onOpen`を呼ぶ',
  en: 'Calls the current `onOpen`',
});

export const eventsListener = message({
  ja: "`useWindowEvent`は、コンポーネントがマウントされている間だけ`window`にリスナーを登録します。`event`の型は、1つ目の引数の`'keydown'`に合わせて`KeyboardEvent`になります。",
  en: "`useWindowEvent` adds a listener to `window` while the component is mounted. The event is typed from the first argument: `'keydown'` gives a `KeyboardEvent`.",
});

export const eventsLatest = message({
  ja: '依存配列はありません。リスナーが呼ぶのはいつも最新の描画のハンドラなので、propsの`onOpen`が変わってもリスナーを登録し直しません。',
  en: 'There is no dependency array. The listener always calls the latest render’s handler, so a new `onOpen` prop never adds the listener again.',
});

export const insteadBefore = message({
  ja: 'フックを探す前に、Reactやブラウザにすでにある書き方を確かめてください。一覧は',
  en: 'Before reaching for a hook, check whether React or the browser already does it. The list is in ',
});

export const see = message({
  ja: 'を見てください。',
  en: '.',
});

export const insteadAfter = message({
  ja: 'にあります。',
  en: '.',
});
