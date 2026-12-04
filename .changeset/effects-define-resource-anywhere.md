---
"@k8ordo/effects": minor
---

`defineResource`を`'use client'`の無いモジュールに移しました。Server Componentのモジュールからリソースの定義をimportできます。これまではServer Componentのモジュールが定義をimportすると、ビルドが`Attempted to call defineResource() from the server`で失敗していました。読むのは今までどおり、Client Componentの`useResource`です。
