---
'@k8ordo/state': major
---

`@k8ordo/state/testing`の`resetStateRegistry()`を`resetState()`に改名しました。ほかのパッケージの`/testing`（`resetLocales()`、`resetMessages()`、`resetColorScheme()`）と同じく、何を後始末するかを名前にしています。

移行: `import { resetStateRegistry } from '@k8ordo/state/testing'`を`import { resetState } from '@k8ordo/state/testing'`に替えます。
