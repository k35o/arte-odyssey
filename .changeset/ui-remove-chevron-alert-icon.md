---
'@k8ordo/ui': major
---

`@k8ordo/ui/icons`から`ChevronIcon`と`AlertIcon`を外しました。propで形を選ぶアイコンはこの2つだけで、ほかのアイコンは形ごとに1つずつあります。向きや状態に合う形のアイコンを使ってください。`ChevronIcon`だけが使っていた型`Direction`も、`@k8ordo/ui`から外しました。

移行:

- `<ChevronIcon direction="down" />`は`<ChevronDownIcon />`に書き換えます。`up`、`left`、`right`も同じです。
- `AlertIcon`は、`status="success"`なら`CircleCheckIcon`、`info`なら`InfoIcon`、`warning`なら`TriangleAlertIcon`、`error`なら`CircleAlertIcon`に書き換えます。
