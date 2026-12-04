import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'Next.jsのApp Routerでも、ロケールはURLの先頭の区間です。最上位のレイアウトを`app/[locale]/layout.tsx`に置き、`@k8ordo/i18n/next`の`LocaleProvider`を1つ置くと、Server ComponentとClient Componentの文言がURLのロケールで描かれるようになります。',
  en: 'Under Next.js’s App Router the locale is the first segment of the URL too. Put the root layout at `app/[locale]/layout.tsx` with one `LocaleProvider` from `@k8ordo/i18n/next`, and the messages of Server Components and Client Components will render in the URL’s locale.',
});

export const see = message({
  ja: 'を見てください。',
  en: '.',
});

export const layoutTitle = message({
  ja: '最上位のレイアウト',
  en: 'The root layout',
});

export const layoutVersion = message({
  ja: '`@k8ordo/i18n/next`は、Next.js 16.3以降の`next/root-params`からロケールを読みます。root paramsは最上位のレイアウトのパラメータなので、`app/layout.tsx`は作らず、`app/[locale]/layout.tsx`を最上位にします。',
  en: '`@k8ordo/i18n/next` reads the locale from `next/root-params`, which Next.js 16.3 and later provide. Root params are the root layout’s parameters, so make `app/[locale]/layout.tsx` the root layout and write no `app/layout.tsx`.',
});

export const layoutProvider = message({
  ja: '`<body>`の中を`LocaleProvider`で1回だけ包みます。`generateStaticParams`で`locales.all`を返すと、ロケールごとのページを静的に書き出せます。',
  en: 'Wrap `<body>`’s children in `LocaleProvider`, once. Return `locales.all` from `generateStaticParams` to write each locale’s pages statically.',
});

export const layoutCallout = message({
  ja: 'その下のClient Componentにロケールを渡す',
  en: 'Hands the locale to the Client Components below',
});

export const layoutBrowser = message({
  ja: 'ブラウザでも集合を定義するため、レイアウトが描くClient Componentで`src/i18n.ts`をimportします。忘れると、ブラウザで文言を呼んだ時点で`message: no locale set is defined in this browser`のエラーになります。',
  en: 'For the browser to define the set too, import `src/i18n.ts` from a Client Component the layout renders. Without it, a message called in the browser throws `message: no locale set is defined in this browser`.',
});

export const layoutProviderWhy = message({
  ja: '`LocaleProvider`は値を渡すだけのProviderです。Next.jsはレイアウトとページを並べて描くので、レイアウトが読んだロケールをページのClient Componentに渡す方法がほかにありません。`@k8ordo/framework`は描画の前にロケールを読むので、Providerを置きません。',
  en: '`LocaleProvider` only hands a value down. Next.js renders a layout and its page side by side, so there is no other way for the layout’s locale to reach the page’s Client Components. `@k8ordo/framework` reads the locale before it renders anything, so it has no provider.',
});

export const acceptTitle = message({
  ja: 'asyncのServer Component',
  en: 'Async Server Components',
});

export const acceptSync = message({
  ja: 'asyncでないServer ComponentとClient Componentは、何も書かずに文言を呼べます。ページは静的なままです。',
  en: 'A Server Component that is not async, and a Client Component, call messages with nothing written. The page stays static.',
});

export const acceptFirst = message({
  ja: 'asyncのServer Componentと`generateMetadata`は、最初に`await accept()`を書きます。文言はReactの`use()`でロケールを読み、`use()`は`await`の後では使えないからです。`accept()`がリクエストに1回だけロケールを読み、後の文言はその値を使います。',
  en: 'An async Server Component and `generateMetadata` write `await accept()` first. A message reads the locale through React’s `use()`, which is not available after an `await`. `accept()` reads it once for the request, and every message after it uses that value.',
});

export const acceptCallout = message({
  ja: 'ほかの処理より前に書く',
  en: 'Before anything else',
});

export const acceptForgotten = message({
  ja: '書き忘れると、`await`の後の文言が`@k8ordo/i18n/next: text was read after an await`で始まるエラーになります。最初の`await`より前に文言を読むと、エラーも出ないまま応答が止まることがあります。`accept()`は、関数の最初に書きます。',
  en: 'Forgotten, the text after an `await` throws an error starting `@k8ordo/i18n/next: text was read after an await`. A message read before the first `await` can stop the response with no error at all. Write `accept()` first in the function.',
});

export const acceptEach = message({
  ja: '同じリクエストで別のコンポーネントが`accept()`を呼んでいると、書き忘れてもエラーにならないことがあります。asyncのコンポーネントは、それぞれ自分で`accept()`を書きます。',
  en: 'Another component’s `accept()` in the same request can hide a missing one, so each async component writes its own.',
});

export const clientTitle = message({
  ja: 'Client Componentと言語の切り替え',
  en: 'Client Components and switching',
});

export const clientRead = message({
  ja: 'Client Componentは`LocaleProvider`が渡すロケールを読みます。サーバーではcontextから、ブラウザでは`LocaleProvider`が最後に描いたロケールを読みます。',
  en: 'A Client Component reads the locale `LocaleProvider` hands it: through context on the server, and in the browser the locale `LocaleProvider` last rendered.',
});

export const clientUrl = message({
  ja: 'ブラウザでURLを読まないのは、Next.jsが次のページを描く間もURLを前のページのままにするからです。`next/link`で別のロケールへ移ると、`@k8ordo/ui`と`@k8ordo/form`の組み込みの文言まで切り替わります。',
  en: 'The browser does not read the URL, because Next.js keeps it on the page being left while it renders the next one. Following a `next/link` to another locale switches every text, `@k8ordo/ui`’s and `@k8ordo/form`’s built-in words included.',
});

export const clientSwitch = message({
  ja: '言語の切り替えは、`usePathname()`のpathnameを`locales.localize`で別のロケールにした`next/link`です。',
  en: 'A language switcher is a `next/link` to the pathname `usePathname()` returns, taken to another locale with `locales.localize`.',
});

export const actionTitle = message({
  ja: 'Server ActionとRoute Handler',
  en: 'Server Actions and Route Handlers',
});

export const actionNoParams = message({
  ja: 'Server ActionとRoute Handlerは描画の外で動き、Next.jsはroot paramsを渡しません。ページがロケールを`bind`でアクションに渡し、アクションは`locales.run`の中で文言を呼びます。',
  en: 'Server Actions and Route Handlers run outside a render, and Next.js gives them no root params. The page binds its locale to the action, and the action calls its messages inside `locales.run`.',
});

export const actionCallout = message({
  ja: 'ブラウザから戻った値なので確かめ直す',
  en: 'Checked again: it came back from the browser',
});

export const actionOutside = message({
  ja: '`run`の外の文言は既定のロケールになります。ここで`accept()`を呼ぶと、`accept: not inside a Server Component render`で始まるエラーになります。',
  en: 'Text read outside `run` is the default locale’s. Calling `accept()` here throws an error starting `accept: not inside a Server Component render`.',
});

export const rootTitle = message({
  ja: '`/`と集合に無いロケール',
  en: '`/` and locales outside the set',
});

export const rootProxy = message({
  ja: '`/`は、proxyで`negotiateRequest`が選んだロケールへリダイレクトします。選び方は',
  en: '`/` is redirected by the proxy to the locale `negotiateRequest` picks. How it picks is covered in ',
});

export const rootNotFound = message({
  ja: '集合に無い`[locale]`は`notFound()`になり、`/fr/…`は404を返します。`locales.params`は`@k8ordo/framework`の宣言なので、Next.jsでは使いません。',
  en: 'A `[locale]` outside the set is `notFound()`, so `/fr/…` answers 404. `locales.params` is `@k8ordo/framework`’s declaration and has no part here.',
});
