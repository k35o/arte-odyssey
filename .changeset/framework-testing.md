---
'@k8ordo/framework': minor
---

新しい入口`@k8ordo/framework/testing`に`resetFramework()`を足しました。フレームワークが`globalThis`に置く2つの値を消します。`vite dev`と静的ビルドがハンドラに渡す環境変数と、別のURLのために描いたHTMLをhydrateしている間に`@k8ordo/i18n`の文言が読むpathnameです。dev serverや静的ビルドをテストのプロセスの中で動かしたあと、それを止めてから呼びます。

```ts
import { resetFramework } from '@k8ordo/framework/testing';

afterEach(async () => {
  await server.close();
  resetFramework();
});
```
