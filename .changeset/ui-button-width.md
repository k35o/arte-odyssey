---
'@k8ordo/ui': major
---

`Button`の`fullWidth`を`width`にしました。`Card`と同じく、`width="full"`で入れ物の幅いっぱいに広がります。既定値の`width="fit"`は中身の幅です。生成UIのカタログの`Button`も、`fullWidth`を`width`にしました。

移行: `fullWidth`は`width="full"`に、カタログのspecの`fullWidth: true`は`width: 'full'`に書き換えます。
