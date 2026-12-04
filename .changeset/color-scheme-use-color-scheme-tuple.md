---
"@k8ordo/color-scheme": major
---

`useColorScheme()`が`[{ scheme, preference }, update]`を返すようにしました。配色を切り替える部品は、このフック1つで画面の配色と訪問者の選択を読み、選択を変えます。

```tsx
const [{ scheme, preference }, update] = useColorScheme();
update({ preference: scheme === 'dark' ? 'light' : 'dark' });
update({ preference: undefined }); // 何も選んでいない状態（system）に戻す
```

- `scheme`は画面の配色（`'light'`か`'dark'`）、`preference`は訪問者が選んだ値（`'light'`か`'dark'`、何も選んでいないときは`undefined`）です。
- `update`は、選択を保存する`@k8ordo/state`のローカル状態の`update`そのものです。今の値からパッチを作る関数も受け取り、`{ committed, finished }`を返します。
- `colorSchemeState`は公開から外しました。読み書きは`useColorScheme()`だけで行います。
- localStorageのキー（`k8ordo-state:color-scheme`）と保存する値の形は変わらないので、訪問者の選択はそのまま残ります。

移行:

- `const { scheme, preference, setPreference } = useColorScheme()`は、`const [{ scheme, preference }, update] = useColorScheme()`にします。
- `setPreference('dark')`は`update({ preference: 'dark' })`、`setPreference('system')`は`update({ preference: undefined })`です。
- 何も選んでいないときの`preference`は、`'system'`ではなく`undefined`になりました。以前の値は`preference ?? 'system'`です。
- `colorSchemeState.storageKey`で保存した値を消していたテストやStorybookは、`@k8ordo/color-scheme/testing`の`resetColorScheme()`を呼びます。
- 型の`UseColorScheme`は、`ColorSchemeValues`（`{ scheme, preference }`）と`ColorSchemeUpdate`になりました。
