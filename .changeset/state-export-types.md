---
'@k8ordo/state': minor
---

`UpdateFn`、`FieldValues`、`SlotOf`、`HashOf`の型をexportしました。`useAppState`が返す`update`を受け取る関数や、`parseCookies`が返す値を受け取る関数を、自分で型を組み立てずに書けます。

```ts
import type { FieldValues, UpdateFn } from '@k8ordo/state';

type Props = {
  update: UpdateFn<typeof listState>;
  prefs: FieldValues<typeof prefsState.fields>;
};
```

あわせて、`UpdateOptions`の`history: 'push'`が効く条件の説明を直しました。urlの値だけでなく、hashの値が変わるときにも新しい履歴エントリを追加します。
