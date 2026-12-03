---
'@k8ordo/color-scheme': major
---

配色の設定を、`defineColorScheme`の定義1つから導く形にしました。zodはpeerから外れます。

```ts
// src/color-scheme.ts
import { defineColorScheme } from '@k8ordo/color-scheme';

export const colorScheme = defineColorScheme({
  defaultPreference: 'system',
  themeColor: { light: '#ffffff', dark: '#0b1020' },
});
```

```tsx
<ColorSchemeScript scheme={colorScheme} />
<ColorSchemeProvider scheme={colorScheme}>{children}</ColorSchemeProvider>
await colorSchemeScriptHash(colorScheme);
```

これまでは`defaultPreference`を`ColorSchemeScript`と`ColorSchemeProvider`の両方に、`themeColor`を`ColorSchemeScript`と`colorSchemeScriptHash`の両方に渡していました。食い違うと、描く前のスクリプトと描いた後のProviderが違う配色を選びます。定義は関数を持たないデータなので、Server Componentのroot layoutからClient ComponentのScriptとProviderへpropsで渡せます。

- `useColorScheme()`は、画面の配色（`'light'`か`'dark'`）だけを返します。
- 訪問者の好みは`@k8ordo/state`の`colorSchemeState`で読み書きします。`setPreference`はなくなりました。

```tsx
const scheme = useColorScheme();
const [{ preference = 'system' }, update] = useAppState(colorSchemeState);
update({ preference: 'dark' });
update({ preference: undefined }); // 何も選んでいない状態（system）に戻す
```

移行:

- `defaultPreference`と`themeColor`を`defineColorScheme`に移し、`ColorSchemeScript`、`ColorSchemeProvider`、`colorSchemeScriptHash`には、その定義を`scheme`として渡します。
- `const { scheme, setPreference } = useColorScheme()`は、`const scheme = useColorScheme()`と`useAppState(colorSchemeState)`に分けます。`setPreference('system')`は`update({ preference: undefined })`です。
- 型の`ColorSchemeScriptOptions`は`ColorSchemeDefinition`に、`UseColorScheme`は`ColorScheme`になりました。
- Storybookのように既定の配色をストーリーごとに変えるときは、その場で`defineColorScheme({ defaultPreference: theme })`を作って`ColorSchemeProvider`に渡します。
