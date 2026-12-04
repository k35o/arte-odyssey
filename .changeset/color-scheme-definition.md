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

移行:

- `defaultPreference`と`themeColor`を`defineColorScheme`に移し、`ColorSchemeScript`、`ColorSchemeProvider`、`colorSchemeScriptHash`には、その定義を`scheme`として渡します。
- 型の`ColorSchemeScriptOptions`は`ColorSchemeDefinition`になりました。
- Storybookのように既定の配色をストーリーごとに変えるときは、その場で`defineColorScheme({ defaultPreference: theme })`を作って`ColorSchemeProvider`に渡します。
