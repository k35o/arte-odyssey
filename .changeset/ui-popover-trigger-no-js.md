---
'@k8ordo/ui': minor
---

`Popover`と`DropdownMenu`の起動ボタンが、ブラウザの`popovertarget`でも開け閉めするようにしました。サーバーで描いたページは、JavaScriptが読み込まれる前にも、JavaScriptが動かない環境でも、起動ボタンでパネルやメニューを開けます。位置はこれまでと同じく、起動ボタンを暗黙のアンカーにして決まります。`DropdownMenu`の`href`の項目は、JavaScriptが動く前にもたどれます。

`Popover.Trigger`の`renderItem`が受け取るprops（`PopoverTriggerProps`）に`popoverTarget`が加わりました。`popovertarget`は`<button>`にしか効かないので、propsはボタンに展開してください。JavaScriptが動いた後は、これまでどおりstateで開け閉めします。

JavaScriptが動く前は、もう一度起動ボタンを押すと閉じます。Escape、枠外のクリック、Tabで抜けたときに閉じるのは、JavaScriptが動いてからです。hydrateの前に開いたパネルは、hydrateしたときに閉じます。

中身をJavaScriptで作る`DatePicker`のカレンダーと`DataTable`の列の選択、JavaScriptが無いと選べない`ListBox`は、JavaScriptが動く前には開きません。`DatePicker`は、入力欄自身の日付の選択がそのまま使えます。
