import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'ブラウザでしか読めない値を、`<Suspense>`の中で`use()`を使って読めるようになります。読み込みはキーごとに1回で、サーバーでは動きません。',
  en: 'Read a value that only the browser can load, with `use()` under a `<Suspense>`. Each key loads once, and never on the server.',
});

export const defineTitle = message({
  ja: '定義',
  en: 'Defining',
});

export const readTitle = message({
  ja: '読み取り',
  en: 'Reading',
});

export const defineReadCallout = message({
  ja: '値が届くまでサスペンドする',
  en: 'Suspends until the value arrives',
});

export const defineDeferredCallout = message({
  ja: '新しいキーの読み込み中も前の値を表示する',
  en: 'Keeps the old value on screen while a new key loads',
});

export const defineFallbackCallout = message({
  ja: 'サーバーはこのfallbackを描画する',
  en: 'The server renders this fallback',
});

export const defineWhat = message({
  ja: '`defineResource({ load })`は、ブラウザで読み込む値を定義します。',
  en: '`defineResource({ load })` defines a value that loads in the browser.',
});

export const defineModule = message({
  ja: "`defineResource`はフックではないので、`'use client'`の無いモジュールに置けます。Server Componentのモジュールからも、同じ定義をimportできます。",
  en: "`defineResource` is not a hook, so it goes in a module without `'use client'`, and a Server Component’s module can import the same definition.",
});

export const readWhat = message({
  ja: '`useResource(resource, key)`は、定義した値を`use()`で読みます。Client Componentから呼びます。',
  en: '`useResource(resource, key)` reads the value with `use()`, from a Client Component.',
});

export const defineSuspend = message({
  ja: '値が届くまでコンポーネントはサスペンドし、rejectされたらいちばん近いエラーバウンダリが受け取ります。`useResource`の上には`<Suspense>`が必要です。',
  en: 'The component suspends until the value arrives, and a rejection goes to the nearest error boundary. It needs a `<Suspense>` above it.',
});

export const onceTitle = message({
  ja: 'キーごとに1回',
  en: 'Once per key',
});

export const onceSame = message({
  ja: '`load`はキーごとに1回だけ呼ばれます。そのキーを読むコンポーネントは、どの描画でも同じPromiseを受け取ります。',
  en: 'Each key loads once. Every component that reads it, in every render, gets the same promise.',
});

export const onceUse = message({
  ja: '`use()`にはこれが必要です。描画の中で作ったPromiseは描画のたびに新しくなり、いつまでもサスペンドします。',
  en: 'That is what `use()` needs: a promise made during render is new every render and suspends forever.',
});

export const onceKey = message({
  ja: 'キーはJSONで書ける値です。JSONにしたときに同じになる2つのキーは、同じ値を読みます。読み込んだ値は、ページを開いている間ずっと残ります。',
  en: 'A key is anything JSON can write, and two keys that write the same JSON read one entry. Entries are kept for the life of the page.',
});

export const serverTitle = message({
  ja: 'サーバーでの描画',
  en: 'On the server',
});

export const serverFallback = message({
  ja: '`useResource`は`use(browser())`でブラウザを求めます。サーバーはいちばん近い`<Suspense>`のfallbackをHTMLに書き、`load`はブラウザでだけ動きます。',
  en: '`useResource` asks for the browser with `use(browser())`. The server writes the nearest `<Suspense>` fallback into its HTML, and `load` runs in the browser alone.',
});

export const serverModule = message({
  ja: 'リソースをモジュールで定義しても安全なのは、このためです。サーバーでは、モジュールに置いたキャッシュをすべてのリクエストが共有します。そこで読み込むと、ある訪問者のデータが別の訪問者のページに表示されかねません。',
  en: 'That is also why a resource is safe to define in a module. On the server, one module-level cache would be shared by every request, and one visitor’s data would reach another’s page.',
});

export const loadTitle = message({
  ja: '`load`に書くもの',
  en: 'What `load` does',
});

export const loadRead = message({
  ja: '`load`は描画の途中で呼ばれるので、読み取りだけを書きます。GETのルートへの`fetch`か、上のようなブラウザのAPIです。',
  en: '`load` runs during a render, so it only reads: a `fetch` of a GET route, or a browser API like the one above.',
});

export const loadServerFunction = message({
  ja: 'Server Functionは変更のためのものです。呼んだ時点でフレームワークの状態を更新するので、描画の途中で呼ぶと、描画中に別のコンポーネントを更新することになります。呼び出しも1つずつ順番に処理されます。',
  en: 'A Server Function is for changes. It updates the framework’s state the moment it is called, which during a render is an update of another component while rendering, and calls queue one at a time.',
});

export const loadServerData = message({
  ja: 'サーバーで読めるデータは、リソースを使わずにサーバーで読みます。Server ComponentがPromiseを渡し、Client Componentが`use()`で読みます。',
  en: 'Data the server can read is better read there, with no resource: a Server Component passes the promise down, and a Client Component reads it with `use()`.',
});

export const newKeyTitle = message({
  ja: '新しいキー',
  en: 'A new key',
});

export const newKeyKeep = message({
  ja: '新しいキーが`useDeferredValue`から来るときや、`startTransition`の中で変わるときは、読み込みの間も前の値が表示されたままです。',
  en: 'When the key comes from `useDeferredValue`, as in the first example, or changes inside `startTransition`, the old value stays on screen while the new key loads.',
});

export const newKeyFallback = message({
  ja: 'それ以外では、読み込みの間はfallbackが表示されます。',
  en: 'Otherwise the fallback shows meanwhile.',
});

export const refreshTitle = message({
  ja: '`refresh`',
  en: '`refresh`',
});

export const refreshAwaitCallout = message({
  ja: '`await`のあとはもう一度`startTransition`で包む',
  en: 'Wrapped in `startTransition` again after the `await`',
});

export const refreshWhat = message({
  ja: '`resource.refresh(key)`は、そのキーをもう一度読み込みます。そのキーを読んでいるコンポーネントは、どれも新しい値で再描画されます。アプリが知っている変更のあとに呼びます。',
  en: '`resource.refresh(key)` loads a key again, and every component reading it renders the new value. Call it after a change you know of.',
});

export const refreshTransition = message({
  ja: '`startTransition`の中で呼ぶと、新しい値が届くまで今の値が表示されたままです。外で呼ぶと、その間はfallbackが表示されます。',
  en: 'Inside `startTransition`, the current value stays on screen until the new one arrives; outside it, the fallback shows meanwhile.',
});

export const refreshAwait = message({
  ja: 'Reactはまだ`await`をまたいでトランジションを引き継がないので、`await`のあとはもう一度`startTransition`で包みます。',
  en: 'React does not carry a transition across an `await` yet, so wrap the call in `startTransition` again after it.',
});

export const refreshAhead = message({
  ja: 'まだ誰も読んでいないキーを渡すと、そのキーの読み込みを始めます。先に読み込んでおくのにも使えます。',
  en: 'A key nobody reads yet starts loading, so `refresh` also loads ahead.',
});

export const refreshRejected = message({
  ja: 'rejectされた読み込みは、そのキーではrejectのまま残ります。そのキーを読むコンポーネントは、どれもエラーバウンダリのfallbackを表示します。やり直すには`refresh(key)`を呼び、エラーバウンダリをリセットします。',
  en: 'A rejected load stays rejected for its key, so every reader shows the error boundary’s fallback. To retry, call `refresh(key)` and reset the boundary.',
});
