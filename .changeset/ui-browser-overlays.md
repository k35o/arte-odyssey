---
'@k8ordo/ui': major
---

開閉する部品が開いているかどうかを、ブラウザだけが持つようにしました。`Popover`、`DropdownMenu`、`ListBox`は`auto`のpopoverになり、枠外のクリック（light dismiss）とEscape（close watcher）でブラウザが閉じます。サブメニューはメニューと一緒に閉じ、Escapeは一番内側の1枚だけを閉じます。`Dialog`、`Drawer`、`CommandPalette`の`<dialog>`と、`Accordion`、`Reasoning`、`ToolInvocation`の`<details>`も、開閉をReactのstateに写さなくなりました。

`isOpen`、`defaultOpen`、`onChange(isOpen)`はこれまでどおり使えます。

- `isOpen`を渡さないときは、Reactは開閉を覚えません。
- `isOpen`を渡したときは、Reactが`showPopover()`、`hidePopover()`、`showModal()`、`close()`で開け閉めします。ブラウザで起きた開閉は`onChange`で知らせ、`isOpen`がそれに従わなければ、開け閉めが済んだあとで`isOpen`のとおりに戻します。これまでは従わないと、`isOpen`と画面が食い違ったままでした。`Accordion.Item`は、これまでどおり押しても親が`isOpen`を変えるまで開け閉めしません。
- `onChange`は、ブラウザで開閉が起きたその場（`beforetoggle`）で呼びます。`Dialog`、`Drawer`、`CommandPalette`は、`isOpen`を渡したときも、`showModal()`で開けば`true`で呼びます。

起動ボタンの変わったところ:

- `Popover`と`DropdownMenu`の起動ボタンは、`aria-expanded`と`aria-controls`を書かなくなりました。開いているかは、ブラウザが`popovertarget`から支援技術へ伝えます。`PopoverTriggerProps`は`ref`、`popoverTarget`、`aria-haspopup`だけになり、`onClick`と`onKeyDown`が無くなりました。開け閉めは`popovertarget`がします。
- hydrateの前に開いたパネルは、hydrateしても開いたままです。`isOpen`を渡したときは`isOpen`に合わせます。
- `ListBox`の起動ボタンは`role="combobox"`で、ARIAが`aria-expanded`を属性で求めるので、書き続けます。`ListBox`、`DatePicker`のカレンダー、`DataTable`の列の選択の起動ボタンは、hydrateしたあとに`popovertarget`を付けます。

`Tooltip`は`manual`のpopoverのままで、Escapeは自分で受けます。`popover="hint"`と`interestfor`はBaseline newly availableではなく、`auto`にすると開くたびにほかのメニューやパネルを閉じるためです。起動ボタンの`aria-describedby`は、開いていなくても中身を指すようになりました。`ContextMenu`も`manual`のままで、枠外のクリックとEscapeを自分で受けます。macOSとLinuxでは右ボタンを押したときにメニューが開き、FirefoxとWebKitは`auto`のpopoverを、ボタンを離したときのlight dismissで閉じるためです。

移行:

- テストで起動ボタンの`aria-expanded`を見ていたときは、`popovertarget`が指す要素の`:popover-open`で確かめます。
- Escapeや枠外のクリックで閉じることを確かめるテストは、合成のイベント（Testing Libraryの`userEvent`や`fireEvent`、Storybookのplay）ではブラウザが閉じません。Playwrightなどの本物の入力で押してください。
- `PopoverTriggerProps`の`onClick`や`onKeyDown`を自分の要素に渡していたときは、消せます。propsは`<button>`に展開してください。
