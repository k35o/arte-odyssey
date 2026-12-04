import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/state`がexportする関数と型の一覧です。`useAppState`はClient Componentのフックで、`StateSeed`はServer Componentで描画するコンポーネントです。ほかはサーバーでもクライアントでも呼べます。',
  en: 'The functions and types `@k8ordo/state` exports. `useAppState` is a Client Component hook, and `StateSeed` a component to render in a Server Component; everything else runs on the server and in the browser.',
});

export const fieldKind = message({
  ja: '定義の種類。`useAppState`はこれを見てストアを選びます。',
  en: 'The kind of definition. `useAppState` picks the store by it.',
});

export const fieldKey = message({
  ja: '1つ目の引数に渡したキー。',
  en: 'The key passed as the first argument.',
});

export const fieldFields = message({
  ja: '渡した`fields`。',
  en: 'The `fields` as passed.',
});

export const fieldsParam = message({
  ja: '保存する値のフィールドを、`fields`に書きます。',
  en: 'The stored values, declared under `fields`.',
});

export const versionedOptionsParam = message({
  ja: '保存する値のフィールドを`fields`に書きます。保存した形を変えたときは、並べて`version`と`migrate`を渡します。省くと、値のオブジェクトをそのまま保存します。',
  en: 'The stored values, declared under `fields`. Once the stored shape has changed, `version` and `migrate` go beside it; without them, the stored value is the bare values object.',
});

export const pageSummary = message({
  ja: 'ページの状態を定義します。`url`の値はURLのクエリに、`entry`の値は履歴エントリの状態に、`hash`の値はURLのフラグメントに保存します。',
  en: 'Defines page state. `url` values go in the URL query, `entry` values in the history entry’s state, and the `hash` value in the URL’s fragment.',
});

export const pageKeyParam = message({
  ja: '状態の名前。`entry`の値を置く名前空間と、ストアの登録に使います。',
  en: 'The state’s name. It is the namespace of the `entry` values and the store’s registry key.',
});

export const pageConfig = message({
  ja: '`url`と`entry`のフィールドと、`hash`のフィールド1つ。少なくともどれか1つを渡します。',
  en: 'The `url` and `entry` fields, and the one `hash` field. Pass at least one.',
});

export const pageReturns = message({
  ja: 'サーバーからもクライアントからもimportできる定義。',
  en: 'A definition that both server and client code can import.',
});

export const pageUrl = message({
  ja: '渡した`url`のフィールド。`@k8ordo/framework`のserverモードでページがexportする`search`や、`@k8ordo/form`の`defineForm`の`fields`に渡します。',
  en: 'The `url` fields as passed. Hand them to a page’s `search` export in `@k8ordo/framework`’s server mode, or to `@k8ordo/form`’s `defineForm` as its `fields`.',
});

export const pageEntry = message({
  ja: '渡した`entry`のフィールド。',
  en: 'The `entry` fields as passed.',
});

export const pageHash = message({
  ja: '渡した`hash`のフィールド。',
  en: 'The `hash` field as passed.',
});

export const pageParseUrl = message({
  ja: '`url`の値を読みます。欠けたパラメータは既定値になります。宣言に合わない値は、フィールドごとに既定値に戻ります。読むときにエラーにはなりません。',
  en: 'Reads the `url` values. A missing parameter gets its default, and a value its field refuses falls back to its default field by field. Reading never throws.',
});

export const pageHref = message({
  ja: "ルーターが作ったURL（`@k8ordo/router`の`href`の戻り値、Next.jsの`Route`、今のページなら`''`）に状態を載せます。書き換えるのはこの定義の`url`のパラメーターだけで、省いたフィールドは既定値として扱い、既定値と同じフィールドはクエリに出しません。`hash`を持つ定義はフラグメントを置き、持たない定義は渡したURLのフラグメントを残します。`base`は足しません。",
  en: "Puts the state on a URL the router built: what `href` of `@k8ordo/router` returned, a Next.js `Route`, or `''` for the page itself. Only this definition’s `url` params are rewritten; a field left out means its default, and fields at their default are left out of the query. A definition with a `hash` slot sets the fragment, and one without keeps the URL’s own. No `base` is added.",
});

export const pageCaveats = [
  message({
    ja: 'フィールドは`@k8ordo/field`の`field`で作った宣言です。どのフィールドも、値が無ければ既定値を読みます。`required`を付けた宣言と、`password`と`file`の宣言は型エラーになり、定義の時点でもエラーになります。',
    en: 'Fields are declarations built with `field` from `@k8ordo/field`. Every field reads a missing value as its default. A declaration with `required`, and a `password` or a `file`, is a type error and throws as the definition is made.',
  }),
  message({
    ja: '`url`に置けるのは、文字列で書ける種類と、その配列だけです。`url`の配列には`default`を付けられません。`hash`には、文字列で書ける種類を1つだけ置けます。`messages`を付けられるのは`url`だけで、GETフォームが表示します。ほかは定義の時点でエラーになります。',
    en: '`url` holds only the kinds a string can spell and lists of them, and a list in `url` takes no `default`. `hash` holds one kind a string can spell. Only `url` takes `messages`, which a GET form shows. Anything else throws as the definition is made.',
  }),
  message({
    ja: '同じフィールドを`url`と`entry`の両方に書くと型エラーになり、実行時にも`declares in both url and entry`を含むエラーになります。どれも渡さないときは`declares neither url, entry nor hash`を含むエラーになります。',
    en: 'A field declared in both `url` and `entry` is a type error, and throws `declares in both url and entry` at runtime. Passing none throws `declares neither url, entry nor hash`.',
  }),
] as const;

export const localSummary = message({
  ja: 'localStorageに置く状態を定義します。消すまで残り、同じ端末のすべてのタブで共有されます。',
  en: 'Defines state in localStorage. It stays until deleted and is shared by every tab on the device.',
});

export const localKeyParam = message({
  ja: '状態の名前。',
  en: 'The state’s name.',
});

export const localReturns = message({
  ja: 'localStorageの状態の定義。',
  en: 'The local state’s definition.',
});

export const localStorageKey = message({
  ja: '値を保存するlocalStorageのキー。`k8ordo-state:<key>`です。',
  en: 'The localStorage key the values are written under: `k8ordo-state:<key>`.',
});

export const localInlineRead = message({
  ja: 'インラインの`<script>`に埋め込むJavaScriptの式。ブラウザで評価すると、保存したオブジェクトか`null`になります。フィールドも`migrate`も通りません。',
  en: 'A JavaScript expression for an inline `<script>`. In the browser it evaluates to the stored object or `null`. Neither the fields nor `migrate` run.',
});

export const localCaveats = [
  message({
    ja: '値はJSONで保存します。どの種類の値もJSONのまま書けるので、日付も文字列のまま残ります。',
    en: 'Values are stored as JSON. Every kind’s value is one JSON keeps as it is, a date included, as its string.',
  }),
  message({
    ja: 'ほかのタブの書き込みは、`storage`イベントで受け取ります。',
    en: 'Writes from other tabs arrive through the `storage` event.',
  }),
] as const;

export const sessionSummary = message({
  ja: 'sessionStorageに置く状態を定義します。再読み込みでは残り、タブを閉じると消えます。',
  en: 'Defines state in sessionStorage. It survives a reload and goes with the tab.',
});

export const sessionKeyParam = message({
  ja: '状態の名前。',
  en: 'The state’s name.',
});

export const sessionReturns = message({
  ja: 'sessionStorageの状態の定義。',
  en: 'The session state’s definition.',
});

export const sessionStorageKey = message({
  ja: '値を保存するsessionStorageのキー。`k8ordo-state:<key>`です。',
  en: 'The sessionStorage key the values are written under: `k8ordo-state:<key>`.',
});

export const sessionInlineRead = message({
  ja: 'インラインの`<script>`に埋め込むJavaScriptの式。ブラウザで評価すると、保存したオブジェクトか`null`になります。フィールドは通りません。',
  en: 'A JavaScript expression for an inline `<script>`. In the browser it evaluates to the stored object or `null`. The fields do not run.',
});

export const sessionCaveats = [
  message({
    ja: '`version`と`migrate`は取りません。',
    en: 'It takes no `version` or `migrate`.',
  }),
  message({
    ja: '同じキーの`defineLocalState`とは別の状態です。',
    en: 'A `defineLocalState` with the same key is a different state.',
  }),
] as const;

export const cookieSummary = message({
  ja: 'Cookieに置く状態を定義します。ブラウザが書き、リクエストのたびにサーバーへ送られます。',
  en: 'Defines state in a cookie. The browser writes it, and every request carries it to the server.',
});

export const cookieKeyParam = message({
  ja: '状態の名前。使える文字は英数字と、HTTPのtokenに入る記号だけです。ほかの文字があると、モジュールの読み込みで`cannot name a cookie`を含むエラーになります。',
  en: 'The state’s name. It may hold only letters, digits and the symbols an HTTP token allows. Anything else throws `cannot name a cookie` as the module loads.',
});

export const cookieReturns = message({
  ja: 'Cookieの状態の定義。',
  en: 'The cookie state’s definition.',
});

export const cookieName = message({
  ja: '値を保存するCookieの名前。`k8ordo-state.<key>`です。',
  en: 'The name of the cookie the values are written under: `k8ordo-state.<key>`.',
});

export const cookieParse = message({
  ja: 'リクエストのCookieから値を読みます。Cookieの名前からパーセントデコードした値を返す`get`を持つものを渡します。`@k8ordo/framework`のserverモードなら、ページでは`request.cookies`をそのまま渡せます。`guard.ts`と`route.ts`とServer Actionでは`cookies()`を渡します。古いバージョンの値は移行して読みますが、書き戻しません。',
  en: 'Reads the values out of a request’s cookies: pass anything whose `get` returns a cookie’s percent-decoded value by name. In `@k8ordo/framework`’s server mode, pass `request.cookies` in a page, and `cookies()` in a `guard.ts`, a `route.ts` or a Server Action. An older version is migrated as it is read, but never written back.',
});

export const cookieWrite = message({
  ja: 'サーバーが同じCookieを書くときの名前と値と属性。`cookies().set(...def.cookie(patch, cookies()))`のように展開して渡します。`patch`は`current`から読んだ今の値に重ねてからフィールドで読むので、省いたフィールドは保存した値のままです。値はエンコードしていないJSONで、属性はブラウザが書くときと同じものに`httpOnly: false`を足したものです。',
  en: 'The name, value and attributes for a server writing the same cookie, spread as `cookies().set(...def.cookie(patch, cookies()))`. `patch` goes over the values read from `current` and is then read through the fields, so a field left out keeps its saved value. The value is unencoded JSON, and the attributes are the ones the browser writes, with `httpOnly: false`.',
});

export const cookieCaveats = [
  message({
    ja: 'ブラウザはCookie Store APIで書きます。属性は`Path=/`と`SameSite=Lax`、400日の`Max-Age`です。`Secure`はAPIが必ず付けます。',
    en: 'The browser writes it with the Cookie Store API, as `Path=/`, `SameSite=Lax` and a `Max-Age` of 400 days. The API always adds `Secure`.',
  }),
  message({
    ja: '`HttpOnly`にはできません。秘密は置かないでください。',
    en: 'It can never be `HttpOnly`. Never put a secret in it.',
  }),
  message({
    ja: '名前と値を合わせて4KBを超えると、`update()`が返すハンドルがrejectします。',
    en: 'Over 4 KB, name and value together, the handle `update()` returns rejects.',
  }),
] as const;

export const memorySummary = message({
  ja: 'JavaScriptの実行環境に置く、フィールドを持たない状態を定義します。再読み込みで初期値に戻ります。',
  en: 'Defines state in the JavaScript runtime, with no fields. A reload resets it to the initial values.',
});

export const memoryKeyParam = message({
  ja: '状態の名前。ストアの登録に使います。',
  en: 'The state’s name, used as the store’s registry key.',
});

export const memoryInitial = message({
  ja: '`initial`に初期値を渡します。値の型とキーの集まりを、この初期値から決めます。サーバーの描画にも使います。',
  en: 'The initial values, under `initial`. The type and the set of keys are taken from them, and the server renders them.',
});

export const memoryReturns = message({
  ja: 'メモリの状態の定義。',
  en: 'The memory state’s definition.',
});

export const memoryInitialField = message({
  ja: '渡した初期値の写し。',
  en: 'A copy of the initial values.',
});

export const memoryCaveats = [
  message({
    ja: 'フィールドはありません。値は実行環境の外に出ないので、関数や`Map`も置けます。',
    en: 'There are no fields. The values never leave the runtime, so a function or a `Map` fits too.',
  }),
  message({
    ja: '値は書き換えずに`update()`で置き換えます。`update()`はまとめず、呼ぶたびにその場で反映します。',
    en: 'Replace values through `update()`, never by mutating them. Each `update()` applies on the spot, unbatched.',
  }),
] as const;

export const appStateSummary = message({
  ja: '定義の今の値と、値を変える`update`を返します。Client Componentのフックで、どの種類の定義にも使えます。',
  en: 'Returns a definition’s current values and the `update` that changes them. One Client Component hook for every kind of definition.',
});

export const appStateDef = message({
  ja: '読み書きする定義。',
  en: 'The definition to read and update.',
});

export const appStateKeys = message({
  ja: '購読するキー。そのキーが変わったときだけ再描画します。`[]`なら何も購読しません。',
  en: 'The keys to subscribe to. Only a change to one of them re-renders. `[]` subscribes to nothing.',
});

export const appStateReturns = message({
  ja: '今の値と、値を変える関数。',
  en: 'The current values, and the function that changes them.',
});

export const appStateCaveats = [
  message({
    ja: 'ページの状態の値は、`url`と`entry`、`hash`をまとめた1つのオブジェクトです。',
    en: 'A page state’s values are its `url`, `entry` and `hash` merged into one object.',
  }),
  message({
    ja: 'サーバーの描画とハイドレーションの描画は既定値で行い、メモリの状態なら初期値で行います。`StateSeed`の下と`@k8ordo/framework`のserverモードでは、ページの状態の`url`とCookieの状態をリクエストの値で描画します。',
    en: 'The server render and the hydration render show the defaults, or a memory state’s initial values. Below a `StateSeed`, and under `@k8ordo/framework`’s server mode, a page state’s `url` values and a cookie state show the request’s values.',
  }),
  message({
    ja: '`update(patch, options?)`はその場で値を反映し、`UpdateHandle`を返します。メモリの状態を除き、同じハンドラの中の呼び出しは1回の書き込みにまとめます。`options`はページの状態にだけあります。',
    en: '`update(patch, options?)` applies on the spot and returns an `UpdateHandle`. Except for memory state, the calls made in one handler go out as one write. `options` exists only on page state.',
  }),
  message({
    ja: 'Providerは要りません。ストアは最初に呼ばれたときに作られます。',
    en: 'No Provider is needed. The store is created on first use.',
  }),
] as const;

export const seedSummary = message({
  ja: 'リクエストのクエリとCookieを、この下の状態の最初の描画に渡します。サーバーの描画とハイドレーションの描画が、既定値でなくリクエストの値で行われます。',
  en: 'Hands the request’s query and cookies to the states rendered below it, so the server render and the hydration render show the request’s values rather than the defaults.',
});

export const seedSearch = message({
  ja: 'ページのクエリ。`URLSearchParams`か、Next.jsの`await searchParams`の値を渡します。この下のページの状態は、`url`の値をここから読みます。',
  en: 'The page’s query: a `URLSearchParams`, or the value of Next.js’s `await searchParams`. The page states below read their `url` values from it.',
});

export const seedCookies = message({
  ja: 'リクエストのCookie。`{ name, value }`の配列を返す`getAll()`を持つものを渡します。Next.jsの`await cookies()`はそのまま渡せます。この型は`CookieList`としてexportしています。',
  en: 'The request’s cookies: anything whose `getAll()` lists `{ name, value }` pairs. Next.js’s `await cookies()` fits as it is. The type is exported as `CookieList`.',
});

export const seedChildren = message({
  ja: 'リクエストの値で描画する部分。',
  en: 'What renders with the request’s values.',
});

export const seedCaveats = [
  message({
    ja: 'Server Componentで描画します。ブラウザに渡るのは、クエリの文字列と、名前が`k8ordo-state.`で始まるCookieだけです。セッションのようなほかのCookieは、ページに含まれません。',
    en: 'Render it in a Server Component. Only the query, as a string, and the cookies whose names start with `k8ordo-state.` reach the browser; other cookies, such as a session, never go into the page.',
  }),
  message({
    ja: '`StateSeed`は、上にある`StateSeed`に重なります。ページで渡した`search`は、レイアウトで渡した`cookies`に足されます。',
    en: 'A `StateSeed` goes over the one above it: the `search` a page passes adds to the `cookies` a layout passed.',
  }),
  message({
    ja: '`@k8ordo/framework`のserverモードでは、フレームワークがどのページにもリクエストの値を渡します。`StateSeed`は要りません。',
    en: 'Under `@k8ordo/framework`’s server mode, the framework seeds every page itself, so no `StateSeed` is needed.',
  }),
] as const;

export const handleSummary = message({
  ja: '`update()`が返すオブジェクトで、2つのPromiseを持ちます。`navigation.navigate()`の戻り値と同じ形です。',
  en: 'What `update()` returns: an object holding two promises, the same shape as `navigation.navigate()` returns.',
});

export const handleCommitted = message({
  ja: '書き込みが終わったときに解決します。URLなら遷移の確定、ストレージとCookieなら保存の完了です。',
  en: 'Resolves once the write has landed: the navigation is committed, or the storage or cookie write has completed.',
});

export const handleFinished = message({
  ja: '書き込みのあとにルーターが行う処理まで、すべて終わったときに解決します。',
  en: 'Resolves once the router has also finished whatever it does after the write.',
});

export const handleCaveats = [
  message({
    ja: 'ハンドルを待たなくてもlintの警告にはなりません。rejectしても未処理のエラーにはなりません。',
    en: 'Leaving the handle unawaited trips no lint rule, and a rejection never surfaces as an unhandled error.',
  }),
  message({
    ja: '後から始まった遷移に取り消された遷移は`AbortError`でrejectします。保存に失敗した書き込みは、そのエラーでrejectします。',
    en: 'A navigation cancelled by a later one rejects with an `AbortError`. A write that fails rejects with its error.',
  }),
] as const;

export const optionsSummary = message({
  ja: 'ページの状態の`update()`が取る、2つ目の引数の型です。',
  en: 'The second argument of a page state’s `update()`.',
});

export const optionsHistory = message({
  ja: "既定は`'replace'`です。`'push'`は、`url`か`hash`の値が変わるときだけ新しい履歴エントリを追加します。",
  en: "`'replace'` by default. `'push'` adds a history entry, and only when a `url` or `hash` value changes.",
});

export const optionsCaveats = [
  message({
    ja: 'ページの状態以外の`update()`には、この引数がありません。',
    en: 'No other kind’s `update()` takes this argument.',
  }),
] as const;

export const versioningSummary = message({
  ja: '`defineLocalState`と`defineCookieState`の`options`に、`fields`と並べて渡す`version`と`migrate`の型です。',
  en: 'The `version` and `migrate` that go beside `fields` in the options of `defineLocalState` and `defineCookieState`.',
});

export const versioningVersion = message({
  ja: '今のバージョン。1以上の整数です。',
  en: 'The current version, a positive integer.',
});

export const versioningMigrate = message({
  ja: '古いバージョンの値を今の形に読み替えます。`fromVersion`は値を書いたときのバージョンで、バージョンを付けずに保存した値は`0`です。',
  en: 'Turns an older version’s values into the current shape. `fromVersion` is the version the value was written with, `0` for a value stored without one.',
});

export const versioningCaveats = [
  message({
    ja: '`version`と`migrate`は一緒に渡します。片方だけだと、定義の時点で`has a version but no migrate`のようなエラーになります。',
    en: '`version` and `migrate` go together. One without the other throws as the definition is made, as in `has a version but no migrate`.',
  }),
  message({
    ja: '返した値は、フィールドごとに読みます。合わないフィールドは既定値に戻ります。',
    en: 'What it returns is read field by field. A field that does not fit falls back to its default.',
  }),
  message({
    ja: '`migrate`の中で例外が起きると、何も保存されていないものとして読み、例外を知らせます（ブラウザでは`useAppState:`で始まるエラーに包んで`reportError`、`parseCookies`ではキーを添えた`console.error`）。投げたものは`cause`に入ります。保存した値には触らず、`update()`も上書きせずに、ハンドルを`update:`で始まるエラーでrejectします。サーバーの`cookie()`も上書きせずにエラーになります。',
    en: 'A `migrate` that throws reads as nothing stored, and the error is reported (`reportError` in the browser, inside an error starting `useAppState:` with what was thrown as its `cause`; `console.error` with the key from `parseCookies`). The stored value is left as it is: an `update()` does not overwrite it and rejects its handle with an error starting `update:`, and a server’s `cookie()` throws instead of writing over it.',
  }),
] as const;

export const resetSummary = message({
  ja: 'ブラウザのストアの登録表を空にします。テストの間で状態を持ち越さないために使います。',
  en: 'Empties the registry of browser stores. Use it so that state does not carry from one test into the next.',
});

export const resetCaveats = [
  message({
    ja: '先にコンポーネントをアンマウントしてください。',
    en: 'Unmount components first.',
  }),
  message({
    ja: '保存した値は消えません。`storageKey`や`cookieName`を使って消します。',
    en: 'Stored values stay. Delete them by `storageKey` or `cookieName`.',
  }),
] as const;

export const valuesOfSummary = message({
  ja: '宣言したフィールドが読む値の型です。`parseUrl`が返す値を受け取る関数を型付けするときに使います。',
  en: 'The values a set of declared fields reads as. Use it to type a function that takes what `parseUrl` returns.',
});

export const valuesOfCaveats = [
  message({
    ja: '`ValuesOf<typeof listState.url>`や`ValuesOf<typeof density.fields>`のように、定義のフィールドを渡します。`default`の無いフィールドの型には、`undefined`が入ることがあります。',
    en: 'Hand it a definition’s fields, as in `ValuesOf<typeof listState.url>` or `ValuesOf<typeof density.fields>`. A field without a `default` may include `undefined` in its type.',
  }),
] as const;

export const urlFieldsSummary = message({
  ja: '`url`に置けるフィールドの型です。文字列で書ける種類か、その配列です。`HashField`は`hash`に置くフィールド1つの型で、配列は入りません。',
  en: 'The fields `url` accepts: a kind a string can spell, or a list of one. `HashField` is the one field `hash` takes, never a list.',
});

export const storedFieldsSummary = message({
  ja: '`entry`と`defineLocalState`、`defineSessionState`、`defineCookieState`の`fields`に置けるフィールドの型です。JSONで残せるので、どの種類も置けます。',
  en: 'The fields `entry` and the `fields` of `defineLocalState`, `defineSessionState` and `defineCookieState` accept. JSON keeps every kind, so every kind fits.',
});

export const urlInputSummary = message({
  ja: '`parseUrl`と`StateSeed`の`search`が受け取るクエリの型です。`URLSearchParams`か、フレームワークがページに渡す形のオブジェクトです。',
  en: 'The query `parseUrl` and `StateSeed`’s `search` take: a `URLSearchParams`, or an object in the shape frameworks hand a page.',
});

export const updateFnSummary = message({
  ja: '`useAppState`が返す2つ目の`update`の型です。`update`を受け取る関数やpropsを型付けするときに使います。`UpdateOptions`を受け取るのはページの状態だけです。',
  en: 'The type of `update`, the second item `useAppState` returns. Use it to type a function or a prop that takes `update`. Only a page state’s takes `UpdateOptions`.',
});

export const slotOfSummary = message({
  ja: 'ページの状態の`url`と`entry`の値の型が`SlotOf`、`hash`の値を`hash`というフィールドで持つ型が`HashOf`です。`useAppState`が返す状態は、この2つを合わせた型です。',
  en: '`SlotOf` is the values a page state’s `url` or `entry` reads as, and `HashOf` the `hash` field the hash value takes. The state `useAppState` returns is the two merged.',
});

export const fieldValuesSummary = message({
  ja: 'フィールドの宣言を読んだ値の型です。`parseCookies`が返す型で、Cookieの状態の値を受け取る関数を型付けするときに使います。',
  en: 'The values a declaration of fields reads as: what `parseCookies` returns. Use it to type a function that takes a cookie state’s values.',
});

export const anyStateSummary = message({
  ja: 'すべての種類の定義のunionです。どの定義でも受け取る関数を型付けするときに使います。`PageState`などの各種類の型も、同じ入口からexportしています。',
  en: 'The union of every kind of definition. Use it to type a function that takes any of them. Each kind’s own type, `PageState` and the rest, is exported from the same entry point.',
});
