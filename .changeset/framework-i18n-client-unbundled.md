---
"@k8ordo/framework": patch
---

`@k8ordo/i18n`を、ブラウザの事前バンドルから外しました。`@k8ordo/i18n`が`'use client'`のモジュール（`@k8ordo/i18n/next`の部品）を持つようになったためです。ほかの`@k8ordo/*`と同じく、ページが同じモジュールを2回読まないようにします。
