import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`window`と`document`が受け取るイベントを、依存配列を書かずに購読できるようになります。要素のイベントは、フックを使わずに書きます。',
  en: 'Listen to the events `window` and `document` receive, with no dependency array. An element’s own events need no hook.',
});

export const windowTitle = message({
  ja: '`window`のイベント',
  en: 'Events on `window`',
});

export const windowLatestCallout = message({
  ja: 'いまの`index`を読む',
  en: 'Reads the current `index`',
});

export const windowOnce = message({
  ja: 'リスナーは、コンポーネントがマウントされている間に一度だけ`window`へ登録され、アンマウントで外れます。',
  en: 'The listener is added to `window` once while the component is mounted, and removed when it unmounts.',
});

export const windowLatest = message({
  ja: 'リスナーが呼ぶのは、いつも最新の描画のハンドラです。`index`が変わってもリスナーを登録し直さず、ハンドラは新しい`index`を読みます。依存配列は書きません。',
  en: 'It always calls the latest render’s handler. When `index` changes, nothing is added again, and the handler reads the new `index`. There is no dependency array to write.',
});

export const windowTypes = message({
  ja: "1つ目の引数は`WindowEventMap`のキーで、`event`の型もそのキーに対応します。`'keydown'`なら`KeyboardEvent`です。",
  en: "The first argument is a key of `WindowEventMap`, and the event is typed to match: `'keydown'` gives a `KeyboardEvent`.",
});

export const documentTitle = message({
  ja: '`document`のイベント',
  en: 'Events on `document`',
});

export const documentSame = message({
  ja: '`useDocumentEvent`は、`document`に対して同じことをします。型は`DocumentEventMap`から付きます。上の例は、タブが隠れたときにいまの`draft`を保存します。',
  en: '`useDocumentEvent` does the same on `document`, typed from `DocumentEventMap`. The example saves the current `draft` when the tab is hidden.',
});

export const stopTitle = message({
  ja: '止め方',
  en: 'Stopping',
});

export const stopNull = message({
  ja: '1つ目の引数に`null`を渡すと、リスナーを外します。上の例は、発表している間だけ`Escape`を受け取ります。',
  en: 'Passing `null` as the first argument removes the listener. The example listens for `Escape` only while presenting.',
});

export const elementsTitle = message({
  ja: '要素のイベント',
  en: 'An element’s events',
});

export const elementsCleanupCallout = message({
  ja: '要素が外れるときの後始末を返す',
  en: 'Returns the cleanup for when the element detaches',
});

export const elementsTargets = message({
  ja: 'この2つのフックは、対応する要素が無い`window`と`document`のためのものです。要素のイベントは、その要素の`on*`のpropで受け取ります。全画面の変化も`onFullscreenChange`で受け取れます。',
  en: 'The two hooks are for the targets no element stands for, `window` and `document`. An element’s own events go in its `on*` props, `onFullscreenChange` included.',
});

export const elementsRef = message({
  ja: '`on*`のpropが無いものは、上のようにref callbackで登録します。React 19のref callbackは、要素が外れるときに呼ぶ後始末の関数を返せます。`IntersectionObserver`やイベントリスナーも同じ形で書けます。',
  en: 'What has no `on*` prop goes in a ref callback, as above. Since React 19 a ref callback can return the cleanup to run when the element detaches. An `IntersectionObserver` or an event listener takes the same shape.',
});
