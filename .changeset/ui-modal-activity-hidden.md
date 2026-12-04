---
'@k8ordo/ui': patch
---

`Dialog`、`Drawer`、`CommandPalette`が`<Activity>`で隠れたときに、`onClose`を呼ばないようにしました。開いたダイアログは、これまでどおり隠れるときにトップレイヤーから外れます。見えないダイアログの後ろで、ページが操作できないまま残ることはありません。`<Activity>`がまた表示すると、`isOpen`のとおりに開き直します。`isOpen`を渡していないときは、隠れる前に開いていれば開き直します。

これまでは隠れたことを閉じる操作として`onClose`に知らせていました。`onClose`で`isOpen`を`false`にするダイアログは、表示し直しても閉じたままでした。隠れるときに`key`を変えて作り直したり、`useLayoutEffect`の後始末で`isOpen`を`false`にしたりして閉じている場合は、その処理を消せます。

`onClose`は、`<dialog>`が閉じるその場で呼ぶようにしました。これまでは、閉じた後のタスクで届く`close`イベントで呼んでいました。`onClose`の中で`<dialog>`の`open`を読むと、まだ`true`です。
