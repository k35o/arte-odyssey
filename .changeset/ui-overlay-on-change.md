---
'@k8ordo/ui': major
---

`Dialog`、`Drawer`、`CommandPalette`の`onClose`を`onChange`にしました。`Popover`や`Accordion.Item`と同じく、開閉を`onChange(isOpen)`で知らせます。

閉じたときは`false`で呼びます。呼ぶ場面はこれまでの`onClose`と同じで、`isOpen`を変えたときや`<Activity>`で隠れたときは呼びません。`isOpen`を渡していないときは、起動ボタンや`<dialog>`の`showModal()`で開いたときに`true`で呼びます。

移行: `onClose={() => setOpen(false)}`は`onChange={setOpen}`に書き換えます。閉じたときだけ処理するなら、`onChange={(isOpen) => { if (!isOpen) … }}`と書きます。
