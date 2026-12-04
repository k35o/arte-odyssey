---
'@k8ordo/ui': major
---

`Table.HeaderCell`と`Table.Cell`の`align`を、論理方向の`'start' | 'center' | 'end'`にしました（型は`CellAlign`）。`Stack`の`align`と同じく、文字の向きに従います。`DataTable`の列の`align`と、生成UIのカタログの`Table`と`DataTable`の列の`align`も同じ値にしました。

表の文字は、既定で文字の向きの始まりに揃います。右から左に書くページでは右に揃います。

移行: `align="right"`は`align="end"`に書き換えます。`align="left"`は既定値なので、消せます。
