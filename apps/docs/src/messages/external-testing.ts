import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'リソースのキャッシュをテストごとに空にし、タイマーとネットワークの状態をテストから動かせるようになります。',
  en: 'Empty the resource cache between tests, and drive the timers and the network state from a test.',
});

export const resourcesTitle = message({
  ja: 'リソースのキャッシュ',
  en: 'The resource cache',
});

export const resourcesKeep = message({
  ja: 'リソースは読み込んだ値をページを開いている間ずっと残すので、テストをまたいでも残ります。`resetResources()`はすべてのリソースのキャッシュを空にし、次の読み取りでもう一度読み込ませます。',
  en: 'A resource keeps what it loaded for the life of the page, which in a test run means across tests. `resetResources()` empties every resource’s cache, so the next read loads again.',
});

export const resourcesWhen = message({
  ja: '同じリソースを読むテストの間で呼びます。`resetResources()`は、テスト用の入り口`@k8ordo/external/testing`からimportします。',
  en: 'Call it between tests that read the same resource. It comes from `@k8ordo/external/testing`, the entry for tests.',
});

export const othersTitle = message({
  ja: 'ほかのフック',
  en: 'The other hooks',
});

export const othersNothing = message({
  ja: 'ほかのフックは、テストの間に何も残しません。リスナーとチャンネル、タイマーは、コンポーネントのアンマウントで消えます。',
  en: 'The other hooks keep nothing between tests: their listeners, channels and timers go when the component unmounts.',
});

export const timersTitle = message({
  ja: 'タイマー',
  en: 'Timers',
});

export const timersFake = message({
  ja: '`useInterval`と`useTimeout`、`usePolling`の待ち時間は、Vitestのフェイクタイマーで進められます。`vi.advanceTimersByTime()`で時間を進めると、その間に呼ばれるはずだったコールバックが呼ばれます。',
  en: 'Vitest’s fake timers drive the delays of `useInterval`, `useTimeout` and `usePolling`. Advance them with `vi.advanceTimersByTime()`, and the callbacks due in that time run.',
});

export const timersAsync = message({
  ja: '`poll`はPromiseを返すので、`usePolling`は`vi.advanceTimersByTimeAsync()`で進めます。Promiseの解決を待ちながら時間を進めます。',
  en: '`poll` returns a promise, so advance `usePolling` with `vi.advanceTimersByTimeAsync()`, which lets promises settle as it goes.',
});

export const onlineTitle = message({
  ja: 'オフライン',
  en: 'Going offline',
});

export const onlineDefine = message({
  ja: 'ブラウザのテストでは、ネットワークを切れません。`useOnline`を確かめるときは、`navigator.onLine`を定義し直してから`offline`イベントを発火させます。',
  en: 'A browser test cannot take the network away. To test `useOnline`, define `navigator.onLine` and dispatch the `offline` event.',
});

export const onlineRestore = message({
  ja: 'テストのあとは、定義したプロパティを消して元の`navigator.onLine`に戻します。',
  en: 'After each test, delete the property to get the real `navigator.onLine` back.',
});
