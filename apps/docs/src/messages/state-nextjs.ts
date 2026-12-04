import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'Next.jsのApp Routerで`@k8ordo/state`を使えるようになります。リクエストの値を最初の描画に渡す方法と、Next.jsで変わる点をたどります。',
  en: 'Use `@k8ordo/state` under the Next.js App Router: seed the first render with the request’s values, and know what changes under Next.js.',
});

export const worksTitle = message({
  ja: '動くもの',
  en: 'What works as is',
});

export const worksSame = message({
  ja: '定義と`useAppState`は、Next.jsでもそのまま使えます。`entry`とlocalStorage、sessionStorageの状態も同じです。Cookieとメモリの状態も変わりません。',
  en: 'Definitions and `useAppState` work under Next.js as they are. So do `entry`, localStorage, sessionStorage, cookie and memory state.',
});

export const worksDiffers = message({
  ja: 'Next.jsで違うのは、サーバーでの読み取りとパスの型検査、URLを変える`update()`の3つです。',
  en: 'Three things differ under Next.js: reading on the server, typed paths, and an `update()` that changes the URL.',
});

export const serverTitle = message({
  ja: 'サーバーでの読み取り',
  en: 'Reading on the server',
});

export const serverParse = message({
  ja: 'App Routerのページは`searchParams`を受け取ります。`parseUrl`に渡すと、`url`のフィールドで読んだ値が返ります。欠けたパラメータには既定値が入り、宣言に合わない値はそのフィールドだけが既定値に戻ります。',
  en: 'An App Router page receives `searchParams`. Hand it to `parseUrl` to get the values read through the `url` fields: a missing parameter takes its default, and a value its field refuses sends only that field back to its default.',
});

export const serverInput = message({
  ja: '`parseUrl`が受け取る型は`UrlInput`です。`URLSearchParams`か、`Record<string, string | string[] | undefined>`の形のオブジェクトです。読むときにエラーにはなりません。',
  en: '`parseUrl` takes a `UrlInput`: a `URLSearchParams`, or an object of the shape `Record<string, string | string[] | undefined>`. Reading never throws.',
});

export const serverHref = message({
  ja: '`href`は純粋な関数なので、Server Componentの中でもそのまま使えます。',
  en: '`href` is a pure function, so it runs inside a Server Component as well.',
});

export const serverSeed = message({
  ja: '`StateSeed`の`search`には、`await searchParams`の値をそのまま渡します。`StateSeed`はServer Componentで描画します。ブラウザに渡るのは、クエリの文字列だけです。',
  en: 'Hand `StateSeed` the value of `await searchParams` as its `search`, as it is. Render `StateSeed` in a Server Component; only the query, as a string, reaches the browser.',
});

export const serverFilters = message({
  ja: '`Filters`は`useAppState(listState)`を呼ぶだけで、propsを受け取りません。`StateSeed`の下にあるページの状態は、渡したクエリを読みます。サーバーの描画とハイドレーションの描画が、既定値でなくURLの値で行われます。',
  en: '`Filters` calls `useAppState(listState)` and takes no props. Every page state below a `StateSeed` reads the query it was given, so the server render and the hydration render show the URL’s values, not the defaults.',
});

export const cookieTitle = message({
  ja: 'Cookieの状態',
  en: 'Cookie state',
});

export const cookieSeed = message({
  ja: 'Cookieの状態には、`StateSeed`の`cookies`に`await cookies()`をそのまま渡します。その下のCookieの状態は、サーバーの描画から保存した値で描画されます。ページに渡るのは、名前が`k8ordo-state.`で始まるCookieだけです。セッションのようなほかのCookieは、サーバーに残ります。',
  en: 'For cookie state, hand `await cookies()` to `StateSeed`’s `cookies` as it is. Every cookie state below it renders the saved values from the server render on. Only the cookies whose names start with `k8ordo-state.` go into the page; other cookies, such as a session, stay on the server.',
});

export const cookieLayer = message({
  ja: 'ページの`StateSeed`は、レイアウトの`StateSeed`に重ねて使えます。ページで渡した`search`は、レイアウトで渡した`cookies`に足されます。',
  en: 'A page’s `StateSeed` goes over the layout’s: the `search` the page passes adds to the `cookies` the layout passed.',
});

export const cookieDynamic = message({
  ja: 'Next.jsでは、`cookies()`を呼んだルートはリクエストごとに描画されます。ほかのルートを静的に保つなら、Cookieの状態を描画する部分だけを`StateSeed`で包みます。',
  en: 'In Next.js, a route that calls `cookies()` renders per request. To keep other routes static, wrap only the part that renders a cookie state in `StateSeed`.',
});

export const cookieWrite = message({
  ja: 'Server Actionで同じCookieを書くときは、定義の`cookie()`を使います。Next.jsの`cookies()`の`get`は、`{ name, value }`のオブジェクトを返します。`cookie()`の2つ目の引数には、値だけを返す`get`で包んで渡します。サーバーのコードで値を読む`parseCookies`にも、同じ`get`を渡します。',
  en: 'To write the same cookie from a Server Action, use the definition’s `cookie()`. The `get` of Next.js’s `cookies()` returns a `{ name, value }` object, so wrap it in a `get` that returns the value alone and pass that as `cookie()`’s second argument. `parseCookies`, which reads the values in server code, takes the same `get`.',
});

export const cookieSpread = message({
  ja: '`cookie()`が返す名前と値と属性を、`set`に展開します。Next.jsの`set`も値をパーセントエンコードするので、ブラウザの`useAppState`がそのまま読めます。',
  en: 'Spread the name, value and attributes `cookie()` returns into `set`. Next.js’s `set` percent-encodes the value too, so `useAppState` in the browser reads it as it is.',
});

export const typedTitle = message({
  ja: 'パスの型検査',
  en: 'Typed paths',
});

export const typedRoute = message({
  ja: '`typedRoutes`を有効にすると、Next.jsの`<Link>`はアプリのパスだけを受け付けます。`href`の第1引数にそのパスを渡すと、返り値の型はパスをリテラルのまま残すので、`<Link>`の型検査がそのまま効きます。このパッケージに登録するものはありません。',
  en: 'With `typedRoutes` enabled, Next.js’s `<Link>` takes only the application’s paths. Pass such a path as `href`’s first argument, and the return type keeps it as a literal, so `<Link>`’s typed check still applies. There is nothing to register with this package.',
});

export const updateTitle = message({
  ja: 'URLを変える`update()`',
  en: '`update()` that changes the URL',
});

export const updateNavigate = message({
  ja: 'Next.jsのルーターは、`navigate`イベントを`intercept()`しません。そのため、URLを変える`update()`が呼ぶ`navigation.navigate()`は、ページ全体の読み込みになります。',
  en: 'The Next.js router does not call `intercept()` on the `navigate` event, so the `navigation.navigate()` an `update()` makes to change the URL is a full page load.',
});

export const updateLinksBefore = message({
  ja: 'URLの変更は、リンクとGETフォームで行ってください。リンクの作り方は',
  en: 'Change the URL with links and GET forms. How to build a link is on ',
});

export const updateLinksAfter = message({
  ja: 'を見てください。History APIで代わりに書く仕組みはありません。',
  en: '. There is no History API fallback.',
});

export const updateOthers = message({
  ja: 'URLを変えない`update()`は影響を受けません。',
  en: 'An `update()` that leaves the URL alone is unaffected.',
});
