import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '3つのフックで、ネットワークと全画面、スクロールの向きを読めるようになります。どのフックも、ハイドレーションの描画ではサーバーと同じ値を返します。',
  en: 'Three hooks read the network, fullscreen and the scroll direction. Each returns the server’s value in the hydration render.',
});

export const serverTitle = message({
  ja: 'サーバーでの値',
  en: 'Values on the server',
});

export const serverLead = message({
  ja: 'サーバーには訪問者のブラウザが無いので、3つのフックはサーバーで次の値を返します。',
  en: 'The server has no visitor’s browser to read, so on the server the three hooks return:',
});

export const serverOnline = message({
  ja: '`useOnline()`：`true`',
  en: '`useOnline()`: `true`',
});

export const serverFullscreen = message({
  ja: '`useFullscreen()`の値：`false`',
  en: 'the value of `useFullscreen()`: `false`',
});

export const serverScroll = message({
  ja: '`useScrollDirection()`：`null`',
  en: '`useScrollDirection()`: `null`',
});

export const serverHydration = message({
  ja: 'ブラウザでも、サーバーのHTMLをハイドレーションする描画ではこの値を返します。ブラウザの値に変わるのは、そのすぐあとの描画です。そのため、ハイドレーションの食い違いは起きません。',
  en: 'In the browser, the render that hydrates the server’s HTML returns them too, and the browser’s value arrives in the render right after. Hydration never mismatches.',
});

export const serverLater = message({
  ja: 'ハイドレーションのあとにブラウザがマウントしたコンポーネントは、最初の描画からブラウザの値を読みます。',
  en: 'A component the browser mounts after hydration reads the browser’s value from its first render.',
});

export const browserOnlyTitle = message({
  ja: 'ブラウザだけのサブツリー',
  en: 'A browser-only subtree',
});

export const browserOnlyCallout = message({
  ja: 'サーバーはここで止まる',
  en: 'The server stops here',
});

export const browserOnlyWhen = message({
  ja: 'ブラウザでしか描画できない部分は、ブラウザだけで描画します。このパッケージには、ハイドレーションが済んだかどうかを返すフックはありません。',
  en: 'A part only the browser can render renders in the browser alone. This package has no hook that says whether hydration has happened.',
});

export const browserOnlyHow = message({
  ja: '`react-dom`の`browser()`を`use()`に渡すと、サーバーはいちばん近い`<Suspense>`のfallbackをHTMLに書きます。コンポーネントの中身はブラウザでだけ描画されるので、`mounted`のようなフラグは要りません。',
  en: 'Pass `browser()` from `react-dom` to `use()`, and the server writes the nearest `<Suspense>` fallback into its HTML. The component renders in the browser alone, with no `mounted` flag.',
});

export const browserOnlyWhy = message({
  ja: 'サーバーのHTMLを出してから、ハイドレーションのあとに描き替えると、レイアウトがずれます。ブラウザでしか分からない値は、それを読むフックがサーバーでの値を持ちます。配色の推測は、`@k8ordo/color-scheme`のフックが持ちます。',
  en: 'Rendering the server’s HTML and then something else once hydrated shifts the layout. A value only the browser knows comes from the hook that reads it, which has its own value for the server. The colour scheme’s guess comes from `@k8ordo/color-scheme`’s hook.',
});

export const onlineTitle = message({
  ja: 'ネットワーク',
  en: 'Network',
});

export const onlineRead = message({
  ja: '`useOnline()`は`navigator.onLine`の値を返し、`online`と`offline`のイベントで更新します。サーバーは訪問者の回線を知らないので、`true`として描画します。',
  en: '`useOnline()` returns `navigator.onLine` and updates on the `online` and `offline` events. The server cannot know the visitor’s connection, so it renders `true`.',
});

export const fullscreenTitle = message({
  ja: '全画面',
  en: 'Fullscreen',
});

export const fullscreenValue = message({
  ja: '値は、いずれかの要素が全画面かどうかです。`setFullscreen(true)`はページ全体（`<html>`）を全画面にし、`setFullscreen(false)`は全画面を終えます。',
  en: 'The value is whether any element is fullscreen. `setFullscreen(true)` puts the whole page (`<html>`) fullscreen, and `setFullscreen(false)` leaves.',
});

export const fullscreenPromise = message({
  ja: '`setFullscreen`はブラウザのPromiseを返します。クリックやキー入力の外で呼ぶと、ブラウザが拒んでPromiseはrejectされます。イベントハンドラから呼び、拒まれたときにできることがあればrejectを処理します。',
  en: '`setFullscreen` returns the browser’s promise, which rejects when the browser refuses, as it does outside a click or a key press. Call it from an event handler, and handle the rejection if you can do anything about it.',
});

export const fullscreenElement = message({
  ja: '1つの要素だけを全画面にするときは、ハンドラでその要素の`requestFullscreen()`を呼びます。そのときも値は追従します。',
  en: 'To put one element fullscreen, call its `requestFullscreen()` in the handler. The value follows either way.',
});

export const scrollTitle = message({
  ja: 'スクロールの向き',
  en: 'Scroll direction',
});

export const scrollValue = message({
  ja: "`'down'`か`'up'`を返し、ページがまだスクロールしていなければ`null`を返します。見るのはページ全体の縦のスクロール（`window.scrollY`）だけです。",
  en: "It returns `'down'`, `'up'`, or `null` until the page has scrolled. Only the page’s vertical scroll (`window.scrollY`) counts.",
});

export const scrollThreshold = message({
  ja: "ページの先頭から`threshold`ピクセル以内で下へスクロールしても、向きは変わりません。下へのスクロールで隠れるバーも、ページの先頭では表示されたままです。上へのスクロールは、どこでも`'up'`になります。",
  en: "Scrolling down within `threshold` pixels of the top leaves the direction as it was, so a bar that hides on the way down stays at the top of the page. Scrolling up turns it `'up'` anywhere.",
});

export const scrollShared = message({
  ja: '同じ`threshold`で呼んだコンポーネントは、1つの記録を読みます。ヘッダーとドックの判断は食い違わず、あとからマウントしたコンポーネントもいまの向きを読みます。同じ値を2か所で使うなら、上のように自分のフックにまとめます。',
  en: 'Every component that asks with the same `threshold` reads one record, so a header and a dock never disagree, and one mounted later reads the direction the others see. To use one threshold in two places, put the call in a hook of your own, as above.',
});
