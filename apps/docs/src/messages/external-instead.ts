import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`useEffect`を書く前に、Reactやブラウザ、ほかのパッケージにある書き方を確かめられます。このパッケージにフックが無いものは、ここに挙げた書き方で書きます。',
  en: 'Before writing a `useEffect`, check what React, the browser or another package already does. What this package has no hook for is written one of these ways.',
});

export const reactTitle = message({
  ja: 'Reactにある書き方',
  en: 'What React does',
});

export const titleTitle = message({
  ja: '`<title>`と`<meta>`',
  en: '`<title>` and `<meta>`',
});

export const titleHoist = message({
  ja: 'ドキュメントのタイトルや`<meta>`は、コンポーネントの中にそのまま書きます。React 19は、これらを`<head>`へ移して描画します。',
  en: 'Write the document’s title or a `<meta>` inside the component. React 19 hoists them into `<head>`.',
});

export const computedTitle = message({
  ja: '計算できる値',
  en: 'Computed values',
});

export const computedRender = message({
  ja: 'propsやstateから計算できる値は、描画の中で計算します。effectでstateにコピーしません。',
  en: 'A value computed from props or state is computed during render, not copied into state by an effect.',
});

export const handlerTitle = message({
  ja: '操作への応答',
  en: 'Responding to the visitor',
});

export const handlerBody = message({
  ja: '訪問者が何かしたときの処理は、そのイベントハンドラに書きます。変えたstateにeffectで反応させる必要はありません。',
  en: 'Something to do because the visitor did something goes in the event handler, not in an effect that reacts to the state it set.',
});

export const dataTitle = message({
  ja: 'サーバーのデータ',
  en: 'Data from the server',
});

export const dataPromise = message({
  ja: 'サーバーで読めるデータは、Server Componentで読み込みを始め、Promiseのままpropsで渡します。Client Componentは`use()`で読みます。',
  en: 'Data the server can read starts loading in a Server Component, which passes the promise down as a prop. The Client Component reads it with `use()`.',
});

export const actionTitle = message({
  ja: 'サーバーでの変更',
  en: 'Changes on the server',
});

export const actionBody = message({
  ja: 'サーバーでの変更はActionで書きます。Server Functionを`useActionState`か`useTransition`で呼べば、送信中の状態と結果はReactが持ちます。',
  en: 'A change on the server is an Action: a Server Function called through `useActionState` or `useTransition`, which hold the pending state and the result.',
});

export const errorTitle = message({
  ja: '描画のエラー',
  en: 'Render errors',
});

export const errorBody = message({
  ja: '描画のエラーはエラーバウンダリで受け取ります。報告するだけなら、ルートの`onCaughtError`と`onUncaughtError`に書きます。',
  en: 'A render error is caught by an error boundary. To report it, use the root’s `onCaughtError` and `onUncaughtError`.',
});

export const effectEventTitle = message({
  ja: '自分で書くeffect',
  en: 'An effect of your own',
});

export const effectEventBody = message({
  ja: 'それでもeffectを書くなら、最新のpropsは`useEffectEvent`で読みます。その前に、このパッケージのフックのどれかがそのeffectにあたらないか確かめてください。',
  en: 'If you still write an effect, read the latest props with `useEffectEvent`. First, though, check whether one of this package’s hooks is that effect.',
});

export const platformTitle = message({
  ja: 'ブラウザにある書き方',
  en: 'What the platform does',
});

export const elementTitle = message({
  ja: '要素のイベントとObserver',
  en: 'Element events and observers',
});

export const elementBody = message({
  ja: '要素のイベントは`on*`のpropで、Observerはref callbackで書きます。書き方は',
  en: 'An element’s events go in its `on*` props, and observers in a ref callback. Both are shown in ',
});

export const scrollTitle = message({
  ja: '描画した要素へのスクロール',
  en: 'Scrolling to a rendered element',
});

export const scrollBody = message({
  ja: '描画した要素へスクロールするときは、その要素のref callbackで`scrollIntoView()`を呼びます。',
  en: 'To scroll to an element once it renders, call `scrollIntoView()` in a ref callback on it.',
});

export const layoutTitle = message({
  ja: '画面とコンテナの大きさ',
  en: 'Viewport and container size',
});

export const layoutBody = message({
  ja: '画面やコンテナの大きさに合わせたレイアウトは、CSSのメディアクエリとコンテナクエリで書きます。`useMediaQuery`や`useWindowSize`はありません。',
  en: 'Layout by viewport or container size is CSS media queries and container queries. There is no `useMediaQuery` or `useWindowSize`.',
});

export const disclosureTitle = message({
  ja: '開閉',
  en: 'Opening and closing',
});

export const disclosureBody = message({
  ja: '開閉は`popover`と`<dialog>`で書きます。ボタンから`<dialog>`を開くのは、`command`と`commandfor`の属性です。`useDisclosure`はありません。',
  en: 'Opening and closing is `popover` and `<dialog>`, and a button opens a `<dialog>` with the `command` and `commandfor` attributes. There is no `useDisclosure`.',
});

export const browserOnlyTitle = message({
  ja: 'ブラウザだけのサブツリー',
  en: 'A browser-only subtree',
});

export const browserOnlyBody = message({
  ja: 'ブラウザでしか描画できないサブツリーは、`<Suspense>`の中で`react-dom`の`browser()`を`use()`に渡します。`mounted`のようなフラグや、ハイドレーションが済んだかを返すフックは要りません。書き方は',
  en: 'A subtree only the browser can render passes `browser()` from `react-dom` to `use()`, inside a `<Suspense>`. No `mounted` flag, and no hook that says whether hydration has happened. It is shown in ',
});

export const serviceWorkerTitle = message({
  ja: 'Service Workerの登録',
  en: 'Registering a service worker',
});

export const serviceWorkerBody = message({
  ja: 'Service Workerは、クライアントのエントリから一度だけ登録します。コンポーネントの中には書きません。',
  en: 'Register a service worker with one call from the client entry, outside any component.',
});

export const packagesTitle = message({
  ja: 'ほかのパッケージが扱うもの',
  en: 'What other packages own',
});

export const packagesLead = message({
  ja: 'ほかのk8ordoのパッケージが扱うものにも、このパッケージのフックはありません。',
  en: 'What another k8ordo package owns has no hook here either.',
});

export const packagesState = message({
  ja: 'localStorageやsessionStorage、Cookie、URLに置く値は`@k8ordo/state`が扱います。',
  en: 'What is kept in localStorage, sessionStorage, cookies or the URL is `@k8ordo/state`’s.',
});

export const packagesColorScheme = message({
  ja: '配色と`prefers-color-scheme`は`@k8ordo/color-scheme`が扱います。',
  en: 'The colour scheme and `prefers-color-scheme` are `@k8ordo/color-scheme`’s.',
});

export const packagesRouter = message({
  ja: 'パス名とナビゲーションは`@k8ordo/router`が扱います。',
  en: 'The pathname and navigation are `@k8ordo/router`’s.',
});

export const packagesUi = message({
  ja: 'クリップボードへのコピーは`@k8ordo/ui`の`CopyButton`が扱います。',
  en: 'Copying to the clipboard is `@k8ordo/ui`’s `CopyButton`.',
});

export const missingTitle = message({
  ja: 'このパッケージに無いフック',
  en: 'Hooks that are not here',
});

export const missingMount = message({
  ja: '`useMount`や`useEffectOnce`、`useUpdateEffect`はありません。どのフックも同期する相手の名前を持ちます。相手を名指さないフックは、名前を変えただけの`useEffect`です。',
  en: 'There is no `useMount`, `useEffectOnce` or `useUpdateEffect`. Every hook here names the system it talks to, and a hook that names none is a `useEffect` under another name.',
});

export const missingState = message({
  ja: '`useToggle`や`useDebounce`、`usePrevious`のような、Reactの状態を扱うだけのフックもありません。どれも`useState`で書くもので、書き方はそれ1つです。',
  en: 'Nor are there React state helpers such as `useToggle`, `useDebounce` or `usePrevious`. They wrap `useState`, which is the one way to write them.',
});

export const see = message({
  ja: 'にあります。',
  en: '.',
});
