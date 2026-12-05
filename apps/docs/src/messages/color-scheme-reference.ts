import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/color-scheme`がexportする関数とコンポーネント、フック、型の一覧です。',
  en: 'Everything `@k8ordo/color-scheme` exports: the functions, the components, the hook and the types.',
});

export const defineSummary = message({
  ja: 'アプリの配色の設定を1つだけ定義します。`ColorSchemeScript`と`ColorSchemeProvider`、`colorSchemeScriptHash()`のすべてに、この定義を渡します。',
  en: 'Defines the application’s color scheme once. `ColorSchemeScript`, `ColorSchemeProvider` and `colorSchemeScriptHash()` all take this one definition.',
});

export const defineDefault = message({
  ja: "何も選んでいない訪問者に適用する値です。`'system'`ならOSの設定に従います。`'light'`か`'dark'`なら、訪問者が選ぶまでその配色になります。",
  en: "What applies to a visitor who has chosen nothing. `'system'` follows the OS setting. `'light'` or `'dark'` keeps every visitor on that scheme until they choose.",
});

export const defineThemeColor = message({
  ja: 'アドレスバーなど、ブラウザのUIに使うライトとダークの色です。あると、スクリプトが画面の配色に合った`theme-color`の`meta`を書きます。ページでは`theme-color`の`meta`を書きません。',
  en: 'The light and dark colors for the browser’s own UI, such as the address bar. With them, the script writes `theme-color` `<meta>` that match the scheme on screen. Render no `theme-color` `<meta>` of your own.',
});

export const defineReturns = message({
  ja: '関数を持たない、凍結したオブジェクトです。',
  en: 'A frozen object with no functions in it.',
});

export const defineCaveats = [
  message({
    ja: '定義はデータなので、Server Componentのルートレイアウトから、Client Componentの`ColorSchemeScript`と`ColorSchemeProvider`へpropsで渡せます。',
    en: 'The definition is plain data, so a root layout that is a Server Component passes it as a prop to `ColorSchemeScript` and `ColorSchemeProvider`, which are Client Components.',
  }),
  message({
    ja: "使えない値は、定義を作った時点でエラーになります。エラー文は`defineColorScheme: defaultPreference is 'light', 'dark' or 'system'`や`defineColorScheme: themeColor needs a colour for both light and dark`で始まります。",
    en: "A value it cannot use throws where the definition is made, with an error beginning `defineColorScheme: defaultPreference is 'light', 'dark' or 'system'` or `defineColorScheme: themeColor needs a colour for both light and dark`.",
  }),
  message({
    ja: 'Storybookのデコレーターのように既定値を変えて描くときは、その場で定義を作って渡せます。',
    en: 'Where the default has to vary, as in a Storybook decorator, make a definition on the spot and pass it.',
  }),
] as const;

export const scriptSummary = message({
  ja: '最初の描画の前に`<html>`へ`dark`クラスを付けるインラインスクリプトです。定義に`themeColor`があると、`theme-color`の`meta`も書きます。ルートレイアウトの`<head>`に置きます。`@k8ordo/framework`では、`src/color-scheme.ts`を見つけたフレームワークが置きます。',
  en: 'The inline script that puts `dark` on `<html>` before the first paint, and writes the `theme-color` `<meta>` when the definition has `themeColor`. It goes in the root layout’s `<head>`. Under `@k8ordo/framework`, the framework finds `src/color-scheme.ts` and places it.',
});

export const scriptScheme = message({
  ja: '`defineColorScheme`が返す定義です。既定値と`themeColor`の色は、ここから読みます。`ColorSchemeProvider`にも同じ定義を渡します。',
  en: 'The definition `defineColorScheme` returns, which the default and the `themeColor` colors are read from. Give `ColorSchemeProvider` the same definition.',
});

export const scriptNonce = message({
  ja: 'スクリプトに付けるnonceです。ハッシュで許可するときは省略します。`@k8ordo/framework`では、フレームワークが応答のnonceを付けます。',
  en: 'The nonce to put on the script. Leave it out when the script is allowed by hash. Under `@k8ordo/framework`, the framework puts the answer’s nonce on it.',
});

export const scriptCaveats = [
  message({
    ja: "`'use client'`のモジュールからexportしているので、Server Componentのルートレイアウトからそのまま描画できます。スクリプトの中身はHTMLにだけ書かれ、ペイロードには載りません。",
    en: "It is exported from a `'use client'` module, so a root layout that is a Server Component can render it directly. The script's text is written into the HTML only, never into the payload.",
  }),
  message({
    ja: 'どのスタイルシートよりも前に置きます。`@k8ordo/framework`は、`<head>`に書いたインラインスクリプトをスタイルシートより前へ移します。',
    en: 'It has to come before every stylesheet. `@k8ordo/framework` moves the inline scripts written in `<head>` ahead of the stylesheets.',
  }),
] as const;

export const providerSummary = message({
  ja: 'ページ全体を包むプロバイダです。ルートレイアウトの`<body>`の中に置きます（`@k8ordo/framework`では、フレームワークが置きます）。ハイドレーションのあと、保存した選択やOSの設定が変わるたびに`<html>`の`dark`クラスを更新します。スクリプトが書いた`theme-color`の`meta`も合わせて書き換えます。',
  en: 'The provider that wraps the whole page. It goes in the root layout, inside `<body>` (under `@k8ordo/framework`, the framework places it). After hydration it updates `dark` on `<html>` whenever the stored choice or the OS setting changes, and the `theme-color` `<meta>` the script wrote along with it.',
});

export const providerScheme = message({
  ja: '`ColorSchemeScript`に渡すのと同じ定義です。何も選んでいない訪問者には、この定義の`defaultPreference`を適用します。',
  en: 'The same definition `ColorSchemeScript` is given. A visitor who has chosen nothing gets its `defaultPreference`.',
});

export const providerChildren = message({
  ja: 'ページ全体です。',
  en: 'The whole page.',
});

export const providerCaveats = [
  message({
    ja: "`'use client'`のモジュールからexportしているので、Server Componentのルートレイアウトからそのまま描画できます。",
    en: "It is exported from a `'use client'` module, so a root layout that is a Server Component can render it directly.",
  }),
  message({
    ja: '`<html>`には`suppressHydrationWarning`を付けます。スクリプトが付けた`class`はサーバーのHTMLに無く、開発時のReactが食い違いとして報告します。',
    en: 'Put `suppressHydrationWarning` on `<html>`. The `class` the script adds is not in the server HTML, and React reports it as a mismatch in development.',
  }),
  message({
    ja: 'アプリに1つだけ置きます。2つあると、それぞれがクラスを付けるので、結果が食い違うことがあります。',
    en: 'Put exactly one in the application. With two, each writes the class, and they can disagree.',
  }),
] as const;

export const hookSummary = message({
  ja: '画面に出ている配色と訪問者の選択、選択を変える`update`を返します。Client Componentで使います。',
  en: 'Returns the scheme on screen, the visitor’s choice, and the `update` that changes the choice. Use it in a Client Component.',
});

export const hookReturns = message({
  ja: '`useState`と同じく、読む値と書く関数の組です。',
  en: 'What is read and how to change it, as `useState` returns them.',
});

export const hookScheme = message({
  ja: "画面に出ている配色で、`'light'`か`'dark'`です。訪問者の選択、定義の既定値、OSの設定の順で決まります。",
  en: "The scheme on screen, `'light'` or `'dark'`, decided by the visitor’s choice, then the definition’s default, then the OS setting.",
});

export const hookPreference = message({
  ja: '訪問者が選んだ値です。何も選んでいないときは`undefined`で、解決した`scheme`とは違います。',
  en: 'What the visitor chose; `undefined` while nothing is chosen. It is not the resolved `scheme`.',
});

export const hookUpdate = message({
  ja: "選択を保存する、`@k8ordo/state`の`update`そのものです。`update({ preference: 'dark' })`で選択を保存し、`update({ preference: undefined })`で選択を消します。",
  en: "`@k8ordo/state`’s own `update` of the choice. `update({ preference: 'dark' })` stores a choice, and `update({ preference: undefined })` clears it.",
});

export const hookCaveats = [
  message({
    ja: 'プロバイダの外で呼ぶと、`useColorScheme: no <ColorSchemeProvider> above it`で始まるエラーになります。既定値は返しません。',
    en: 'Called outside the provider, it throws an error starting with `useColorScheme: no <ColorSchemeProvider> above it`. It does not return the default.',
  }),
  message({
    ja: '`<html>`のクラスは自分で書き換えません。`update`で保存した選択から、プロバイダがクラスを付け替えます。',
    en: 'It never changes the class on `<html>` itself. The provider swaps the class from the choice stored with `update`.',
  }),
  message({
    ja: "サーバーの描画とハイドレーションの描画では、`preference`は`undefined`です。`scheme`は既定値から決めた値で、既定値が`'system'`なら`'light'`です。保存した選択とOSの設定は、その次の描画から反映されます。",
    en: "In the server render and the hydration render, `preference` is `undefined`, and `scheme` is decided from the default: `'light'` for a `'system'` default. The stored choice and the OS setting are reflected from the render after that.",
  }),
  message({
    ja: '同じタブで`localStorage.setItem`を直接呼んだ値は、再読み込みまで画面に反映されません。',
    en: 'A direct `localStorage.setItem` in the same tab is not reflected until a reload.',
  }),
  message({
    ja: "アプリの中で`defineLocalState('color-scheme', …)`を定義しないでください。種類と名前が同じなので、選択を保存するストアを共有します。",
    en: "Do not define `defineLocalState('color-scheme', …)` in the application. With the same kind and name, it would share the store that keeps the choice.",
  }),
] as const;

export const hookExampleBefore = message({
  ja: 'トグルと3択の作り方は',
  en: 'A toggle and a three-way choice are built in the ',
});

export const hookExampleAfter = message({
  ja: 'を見てください。',
  en: ' guide.',
});

export const hashSummary = message({
  ja: "`ColorSchemeScript`が描画するインラインスクリプトのSHA-256を、CSPのソースの形（`'sha256-…'`）で返します。nonceを使わずにスクリプトを許可するポリシーに入れます。",
  en: "Resolves to the SHA-256 of `ColorSchemeScript`’s inline script as a CSP source, `'sha256-…'`. Put it in a policy that allows the script without a nonce.",
});

export const hashScheme = message({
  ja: '`ColorSchemeScript`に渡している定義です。既定値と色はスクリプトの文字列に入るので、ハッシュは定義で変わります。`themeColor`のキーを書く順は、ハッシュに影響しません。',
  en: 'The definition `ColorSchemeScript` is given. The default and the colors are written into the script, so the hash depends on the definition. The order of `themeColor`’s keys does not.',
});

export const hashReturns = message({
  ja: "`'sha256-…'`のように、前後の引用符を含んだCSPのソースです。",
  en: "A CSP source such as `'sha256-…'`, quotes included.",
});

export const hashCaveats = [
  message({
    ja: 'ハッシュの値をポリシーに書き写さず、ポリシーを書く場所で毎回呼びます。スクリプトの文字列はインストールしたバージョンのもので、更新で変わることがあります。',
    en: 'Call it where the policy is written, every time, instead of copying its value. The script text belongs to the installed version, and an update may change it.',
  }),
  message({
    ja: '応答ごとにnonceを付けられるなら、ハッシュは要りません。',
    en: 'Where every response can carry a nonce, the hash is not needed.',
  }),
] as const;

export const hashExampleBefore = message({
  ja: 'ポリシーの組み立て方は',
  en: 'Building the policy is covered in the ',
});

export const hashExampleAfter = message({
  ja: 'を見てください。',
  en: ' guide.',
});

export const resetSummary = message({
  ja: 'ブラウザのテストの間で、初めて訪れたときの状態に戻します。保存した選択と`<html>`のクラス、インラインスクリプトが書いたtheme-colorの`<meta>`を消し、好みのストアを捨てます。',
  en: 'Puts things back as a first visit finds them, between browser tests. It removes the stored choice, the class on `<html>` and the theme-color `<meta>` the inline script wrote, and drops the preference’s store.',
});

export const resetCaveats = [
  message({
    ja: '先にコンポーネントをアンマウントしてください。',
    en: 'Unmount components first.',
  }),
  message({
    ja: '好みのストアは`@k8ordo/state`のレジストリにあるので、レジストリごと空にします。ほかのstateのストアも消えます。',
    en: 'The preference’s store lives in the `@k8ordo/state` registry, so the whole registry is emptied, and every other state’s store goes with it.',
  }),
] as const;

export const colorSchemeSummary = message({
  ja: '画面に出せる配色です。`useColorScheme()`が返す`scheme`の型です。',
  en: 'A scheme that can be on screen. The type of the `scheme` `useColorScheme()` returns.',
});

export const valuesSummary = message({
  ja: '`useColorScheme()`が返す組の1つ目、画面の配色と訪問者の選択の型です。',
  en: 'The first of what `useColorScheme()` returns: the scheme on screen and the visitor’s choice.',
});

export const updateSummary = message({
  ja: '`useColorScheme()`が返す`update`の型です。`@k8ordo/state`の`useAppState`が返す`update`と同じで、`{ committed, finished }`を返します。',
  en: 'The type of the `update` `useColorScheme()` returns, the same as the `update` `@k8ordo/state`’s `useAppState` returns. It returns `{ committed, finished }`.',
});

export const preferenceSummary = message({
  ja: "配色か`'system'`です。`defaultPreference`としての`'system'`は、OSの設定に従います。3択の選択肢としての`'system'`は「何も選んでいない」を表し、`update({ preference: undefined })`で保存します。",
  en: "A scheme, or `'system'`. As a `defaultPreference`, `'system'` follows the OS setting. As an option of a three-way choice, it means nothing chosen, stored with `update({ preference: undefined })`.",
});

export const definitionSummary = message({
  ja: '`defineColorScheme`が返す定義の型です。`ColorSchemeScript`と`ColorSchemeProvider`の`scheme`と、`colorSchemeScriptHash()`の引数の型です。',
  en: 'The definition `defineColorScheme` returns. The type of the `scheme` that `ColorSchemeScript` and `ColorSchemeProvider` take, and of `colorSchemeScriptHash()`’s argument.',
});

export const providerPropsSummary = message({
  ja: '`ColorSchemeProvider`のpropsの型です。プロバイダを包むコンポーネントを自分で作るときに使います。',
  en: 'The props of `ColorSchemeProvider`. Use it for a component of your own that wraps the provider.',
});

export const scriptPropsSummary = message({
  ja: '`ColorSchemeScript`のpropsの型です。スクリプトを包むコンポーネントを自分で作るときに使います。',
  en: 'The props of `ColorSchemeScript`. Use it for a component of your own that wraps the script.',
});
