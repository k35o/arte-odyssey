---
'@k8ordo/form': major
---

`useAsyncCheck`をなくし、サーバーへの問い合わせを`form.field(path, { check })`で付けるようにしました。問い合わせはその欄のもので、結果を表示するために`revalidate`を渡す必要はありません。問い合わせ中かどうかは`field.isChecking`で読みます。

```tsx
const slug = form.field('slug', { check: checkSlugAvailable });

<input {...slug.input} />
<button disabled={slug.isChecking} type="submit">保存</button>
```

`input`には、入力欄から離れたときに問い合わせる`onBlur`が入ります。入力欄から離れたときに問い合わせ、後から届いた古い値の結果は使わず、空にして離れると前の結果を消すのは、これまでと同じです。

`check`が失敗したときは、投げられたものを`reportError`で報告します。Safariでも`window`の`error`イベントの`error`に投げられたものがそのまま入り、`Script error.`という中身の無い報告にはなりません。

移行: `const taken = useAsyncCheck(check, form.revalidate)`と`{...taken.props}`を消し、`form.field(path, { check })`にします。`taken.isChecking`は`field.isChecking`です。型の`AsyncCheck`は無くなり、関数の型は`FieldCheck`です。
