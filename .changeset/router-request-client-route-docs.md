---
'@k8ordo/router': patch
---

`'use client'`の`page.tsx`と`layout.tsx`、`not-found.tsx`は`request`を受け取らないことを、`PageProps`と`LayoutProps`の`request`の説明とガイドに書きました。`@k8ordo/framework`がこうしたファイルに`request`を渡さなくなったためです。型は変えていません。
