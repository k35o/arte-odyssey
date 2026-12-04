---
'@k8ordo/ui': major
---

`Suggestion.Item`の`onSelect`を`onAction`にしました。`DropdownMenu.Item`などと同じく、項目を押したときの処理は`onAction`で受け取ります。受け取る値は、これまでどおり`value`です。

移行: `onSelect`を`onAction`に書き換えます。
