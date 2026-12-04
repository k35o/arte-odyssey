---
'@k8ordo/form': major
---

型の別名`ValidityFlag`と`RuleMessage`をexportから外しました。`ValidityFlag`は`@k8ordo/field`の`Flag`と同じ型で、同じものに2つの名前がありました。`RuleMessage`は、規則の文言として文字か文字を返す関数を受け取る、というだけの型です。

移行: `ValidityFlag`は`import type { Flag } from '@k8ordo/field'`の`Flag`に替えます。`RuleMessage`は`string | (() => string)`と書きます。
