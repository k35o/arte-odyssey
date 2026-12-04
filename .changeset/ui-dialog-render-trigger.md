---
'@k8ordo/ui': minor
---

`Dialog`と`Drawer`に`renderTrigger`を足しました。渡した関数が受け取るpropsを`<button>`（または`Button`）に展開すると、そのボタンがブラウザの`command="show-modal"`でダイアログを開きます。サーバーで描いたページは、JavaScriptが読み込まれる前にも、JavaScriptが動かない環境でも、ボタンでダイアログを開けます。

```tsx
<Dialog
  renderTrigger={(trigger) => <Button {...trigger}>確認する</Button>}
  title="確認"
>
  …
</Dialog>
```

ボタンはダイアログのすぐ前に描きます。propsの型は`DialogTriggerProps`と`DrawerTriggerProps`で、`command`と`commandfor`だけを持ちます。`@types/react`がこの2つの属性を型に持たないので、JSXに直接書かずに展開してください。開いたことと閉じたことは`onChange`で受け取れ、`defaultOpen`もこれまでどおり使えます。

`renderTrigger`と`isOpen`は一緒に渡せず、型エラーになります。ボタンは`isOpen`を持つ親を待たずにダイアログを開くためです。ボタン以外のきっかけで開くときは、これまでどおり`isOpen`を使います。

見出しの横の閉じるボタンも`command="close"`で閉じるようにしました。JavaScriptが動く前にも閉じ、Escapeでも閉じます。枠外のクリックで閉じるのは、これまでどおりJavaScriptが動いてからです。
