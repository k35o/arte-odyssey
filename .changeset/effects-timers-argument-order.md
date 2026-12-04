---
"@k8ordo/effects": major
---

`useInterval`、`useTimeout`、`useAnimationFrame`の引数を、何を見るかを先に、callbackを最後に並べ替えました。`useInterval(ms, callback)`、`useTimeout(ms, callback)`、`useAnimationFrame(running, callback)`と書きます。止めるときは最初の引数を`null`（`useAnimationFrame`は`false`）にします。`useAnimationFrame`の`running`は省略できなくなりました。`@k8ordo/external@5.0.0`から移るときは、引数の順を入れ替えてください。
