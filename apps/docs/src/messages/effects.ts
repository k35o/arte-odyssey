import { message } from '@k8ordo/i18n';

export const description = message({
  ja: 'ブラウザの状態やイベント、ほかのタブ、タイマーとの同期を`useEffect`なしで書けるReactのフック集です。値を返すフックはハイドレーションの描画でサーバーと同じ値を返すので、食い違いが起きません。',
  en: 'React hooks that synchronize with the browser’s state and events, other tabs and timers, so components write no `useEffect`. Value hooks return the server’s value while hydrating, so hydration never mismatches.',
});

export const tagline = message({
  ja: '`useEffect`を書かずにブラウザやタブ、タイマーと同期するReactのフック集',
  en: 'React hooks that sync with the browser, tabs and timers without `useEffect`',
});

export const claimNamedTitle = message({
  ja: '同期する相手の名前を持つフック',
  en: 'Hooks named for what they sync with',
});

export const claimNamedBody = [
  message({
    ja: '`useWindowEvent`は`window`のイベントと、`useDocumentEvent`は`document`のイベントと同期します。名前を変えただけの`useEffect`になる`useMount`のようなフックはありません。',
    en: '`useWindowEvent` syncs with `window`’s events, and `useDocumentEvent` with `document`’s. There is no `useMount` or the like, which would be a `useEffect` under another name.',
  }),
  message({
    ja: '依存配列は書きません。ハンドラは呼ばれる時点で最新の描画のものになるので、いまの`draft`を読めます。',
    en: 'There is no dependency array. A handler is the latest render’s when it runs, so it reads the current `draft`.',
  }),
] as const;

export const claimHydrationTitle = message({
  ja: 'ハイドレーションで食い違わない値',
  en: 'Values that hydrate without a mismatch',
});

export const claimHydrationBody = [
  message({
    ja: '値を返すフックは、サーバーとハイドレーションの描画ではサーバーの値を返します。ブラウザの値を返すのは、そのすぐあとの描画からです。',
    en: 'A value hook returns the server’s value on the server and in the hydration render. The browser’s value comes from the render right after.',
  }),
  message({
    ja: '`useResource`を使うサブツリーは、ブラウザだけで描画されます。サーバーは`<Suspense>`のfallbackをHTMLに書きます。',
    en: 'A subtree that calls `useResource` renders in the browser alone. The server writes the `<Suspense>` fallback into its HTML.',
  }),
] as const;

export const claimStopsTitle = message({
  ja: 'コンポーネントと一緒に止まる同期',
  en: 'Sync that stops with the component',
});

export const claimStopsBody = [
  message({
    ja: 'リスナーとチャンネル、タイマー、ポーリングはコンポーネントのマウントで始まります。アンマウントすると、どれも止まります。',
    en: 'Listeners, channels, timers and polls start when the component mounts and stop when it unmounts.',
  }),
  message({
    ja: 'アンマウントやキーの変更があると、実行中の`poll`は受け取った`signal`で中断されます。',
    en: 'On unmount, or when the key changes, a poll in flight is aborted through the `signal` it received.',
  }),
] as const;

export const navBrowserState = message({
  ja: 'ブラウザの状態',
  en: 'Browser state',
});

export const navEvents = message({
  ja: 'イベント',
  en: 'Events',
});

export const navTabs = message({
  ja: 'ほかのタブ',
  en: 'Other tabs',
});

export const navTimers = message({
  ja: 'タイマー',
  en: 'Timers',
});

export const navPolling = message({
  ja: 'ポーリング',
  en: 'Polling',
});

export const navResources = message({
  ja: 'リソース',
  en: 'Resources',
});

export const navInstead = message({
  ja: 'Effectの代わり',
  en: 'Instead of Effects',
});

export const navTesting = message({
  ja: 'テスト',
  en: 'Testing',
});

export const navHowItWorks = message({
  ja: '仕組み',
  en: 'How it works',
});

export const navReference = message({
  ja: 'API',
  en: 'API',
});
