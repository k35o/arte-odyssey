import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '訪問者が選んだ配色は、`@k8ordo/state`のローカル状態としてlocalStorageに保存されます。保存される値の形と、選んだ値の読み方が分かります。',
  en: 'The visitor’s choice is stored in localStorage as an `@k8ordo/state` local state. You will learn the stored shape and how to read the choice.',
});

export const definitionTitle = message({
  ja: '保存先の定義',
  en: 'The stored state',
});

export const definitionKeyCallout = message({
  ja: '状態の名前。localStorageのキーは`k8ordo-state:color-scheme`',
  en: 'The state’s name. The localStorage key is `k8ordo-state:color-scheme`',
});

export const definitionOptionalCallout = message({
  ja: '`default`が無いので、無い値は`undefined`。「何も選んでいない」',
  en: 'No `default`, so an absent value is `undefined`: “nothing chosen”',
});

export const definitionStateBefore = message({
  ja: '`@k8ordo/color-scheme`は、この定義をパッケージの中に持ち、exportしません。読み書きは`useColorScheme()`だけで行います。`defineLocalState`の仕組みは`@k8ordo/state`の',
  en: '`@k8ordo/color-scheme` keeps this definition inside the package and does not export it; `useColorScheme()` is the one way to read and change it. How `defineLocalState` works is covered in ',
});

export const definitionStateAfter = message({
  ja: 'を見てください。',
  en: ' in `@k8ordo/state`.',
});

export const definitionKey = message({
  ja: 'ブラウザの開発者ツールでは、このキーで保存した値を確かめられます。',
  en: 'In a browser’s developer tools, the stored value is under this key.',
});

export const definitionOptional = message({
  ja: '初めて訪れたときのOSの設定が、選択として保存されることはありません。',
  en: 'The OS setting on the first visit is never stored as a choice.',
});

export const rowsTitle = message({
  ja: '保存される値',
  en: 'What is stored',
});

export const rowsWhen = message({
  ja: 'localStorageに書き込むのは、`useColorScheme()`が返す`update`を呼んだときだけです。呼び方ごとに、保存される値は次のようになります。',
  en: 'localStorage is written only when the `update` from `useColorScheme()` is called. Here is what each call stores.',
});

export const rowsNever = message({
  ja: '一度も選んでいない：何も保存されていません。`localStorage.getItem`は`null`を返します。',
  en: 'Never chose: nothing is stored, and `localStorage.getItem` returns `null`.',
});

export const rowsDark = message({
  ja: '`update({ preference: \'dark\' })`：`{"preference":"dark"}`が保存されます。',
  en: '`update({ preference: \'dark\' })`: `{"preference":"dark"}` is stored.',
});

export const rowsLight = message({
  ja: '`update({ preference: \'light\' })`：`{"preference":"light"}`が保存されます。',
  en: '`update({ preference: \'light\' })`: `{"preference":"light"}` is stored.',
});

export const rowsSystem = message({
  ja: '`update({ preference: undefined })`：`{}`が保存されます。',
  en: '`update({ preference: undefined })`: `{}` is stored.',
});

export const rowsSame = message({
  ja: '`preference`の無い`{}`は、読む側には何も保存されていないのと同じです。どちらも「何も選んでいない」として読まれ、定義の既定値が使われます。',
  en: 'When read, `{}` is the same as nothing stored. Both mean nothing chosen, and the definition’s default applies.',
});

export const rowsDefaultBefore = message({
  ja: '既定値は保存されません。`defineColorScheme`の`defaultPreference`を変えたときの動作は',
  en: 'The default is never stored. What changing the `defaultPreference` of `defineColorScheme` does is covered in ',
});

export const rowsDefaultAfter = message({
  ja: 'を見てください。',
  en: '.',
});

export const rowsBlocked = message({
  ja: 'サイトのデータの保存を止めたブラウザでは、選択を保存できません。スクリプトとプロバイダは定義の`defaultPreference`で描画します。`update`で選んだ配色は、次に読み込むまでメモリに残ります。',
  en: 'A browser that blocks site data cannot store a choice. The script and the provider apply the definition’s `defaultPreference`, and a scheme set with `update` stays in memory until the next load.',
});

export const readTitle = message({
  ja: '選んだ値の読み取り',
  en: 'Reading the choice',
});

export const readHook = message({
  ja: "どのClient Componentでも、`useColorScheme()`の`preference`で保存した値を読めます。値は`'light'`か`'dark'`か`undefined`です。サーバーの描画とハイドレーションの描画では`undefined`です。",
  en: "Any Client Component reads the stored value as `preference` from `useColorScheme()`: `'light'`, `'dark'` or `undefined`. In the server render and the hydration render, it is `undefined`.",
});

export const readScheme = message({
  ja: '画面に適用中の配色は、同じ値の`scheme`です。',
  en: 'The scheme currently applied is `scheme`, beside it.',
});

export const readInline = message({
  ja: '最初の描画の前に動く自前のインラインスクリプトでは、保存した値ではなく`<html>`の`dark`クラスを読みます。`ColorSchemeScript`の後ろに置いたスクリプトが動くときには、保存した選択と既定値、OSの設定から決めたクラスがもう付いています。',
  en: 'An inline script of your own that runs before the first paint reads the `dark` class on `<html>`, not the stored value. By the time a script placed after `ColorSchemeScript` runs, the class is already set from the stored choice, the default and the OS setting.',
});

export const tabsTitle = message({
  ja: 'ほかのタブとの同期',
  en: 'Syncing across tabs',
});

export const tabsSync = message({
  ja: '別のタブで選び直した配色は、`storage`イベントでこのタブのプロバイダにも反映されます。`<html>`のクラスもその場で変わります。別のタブでlocalStorageを消した場合も同じです。',
  en: 'A choice made in another tab reaches this tab’s provider through the `storage` event, and the class on `<html>` changes in place. The same happens when another tab clears localStorage.',
});

export const tabsSameTab = message({
  ja: '`storage`イベントは、書き込んだタブ自身では発火しません。同じタブで`localStorage.setItem`を直接呼んでも、再読み込みするまでプロバイダには反映されません。選択を変えるときは`useColorScheme()`の`update`を使います。',
  en: 'The `storage` event does not fire in the tab that wrote. A direct `localStorage.setItem` in the same tab is not reflected in the provider until a reload. Change the choice through the `update` of `useColorScheme()`.',
});

export const besideTitle = message({
  ja: 'ほかの設定',
  en: 'Other preferences',
});

export const besideOwnBefore = message({
  ja: 'ほかの表示の設定は、別の名前で定義した自前の`defineLocalState`に保存します。書き方は`@k8ordo/state`の',
  en: 'Store other display preferences in a `defineLocalState` of your own under another name. See ',
});

export const besideOwnAfter = message({
  ja: 'を見てください。',
  en: ' in `@k8ordo/state`.',
});

export const besideServer = message({
  ja: 'サーバーが値で応答を変える設定は、localStorageではなくCookieに置きます。どの設定をどこに置くかは',
  en: 'A preference the server answers by goes in a cookie, not in localStorage. Which preference goes where is set out in ',
});

export const besideServerAfter = message({
  ja: 'の「設定の置き場所」を見てください。',
  en: ', under “Where a preference is kept”.',
});

export const besideCollision = message({
  ja: "アプリの中で`defineLocalState('color-scheme', …)`を定義しないでください。`@k8ordo/state`は種類と名前ごとに1つのストアを作るので、`@k8ordo/color-scheme`と同じストアと保存した値を共有します。エラーにはなりません。開発サーバーがモジュールを評価し直したときも同じ名前で定義し直されるため、`@k8ordo/state`には2つ目の定義と見分けられないのです。`defineSessionState`や`defineCookieState`で同じ名前を使うのは構いません。種類が違えば別の置き場所です。",
  en: "Do not define `defineLocalState('color-scheme', …)` in the application. `@k8ordo/state` keeps one store per kind and name, so it would share `@k8ordo/color-scheme`’s store and stored value, and no error says so: a dev server re-evaluating a module defines the same name again, which `@k8ordo/state` cannot tell from a second definition. `defineSessionState` or `defineCookieState` may use the name; a different kind is a different place.",
});
