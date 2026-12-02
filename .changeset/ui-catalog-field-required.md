---
'@k8ordo/ui': minor
---

生成UIのカタログの入力欄に、任意の`required`を足しました。4.0.0で`required`を書けたのは`DatePicker`、`ColorPicker`、`Combobox`、`Switch`の4つでした。ほかの入力欄に書くと、`catalogPropIssues`が`Unknown prop "required"`を返していました。3.0.0では`FormControl`の項目に書けた必須の印を、生成したフォームに出せませんでした。

`required`を書けるようになった項目は次のとおりです。

- 文字や数を入力する欄：`TextField`、`Textarea`、`PasswordInput`、`NumberField`
- 選ぶ欄：`Select`、`Radio`、`RadioCard`、`CheckboxGroup`、`CheckboxCard`、`Autocomplete`
- そのほか：`Checkbox`

`FormControl`で描く入力欄は、`required: true`でラベルに必須の印が出て、入力に`required`属性が付きます。`Radio`や`CheckboxGroup`のようにグループになる入力欄では、印がグループの名前に入ります。`Checkbox`は`Switch`と同じで、自分のラベルの後ろに印を描きます。

`required`は検証をしません。空のまま`Button`を押しても`press`は伝わるので、値は操作を受け取った側で確かめます。モデルにそれを伝える1行を`catalogRules`に足しました。

`Slider`と`RangeSlider`はいつも値を持つので、`required`を持ちません。`ListBox`、`Calendar`、`Pagination`にも書けません。

`FileField`にも書けません。カタログの`FileField`は値も`name`も持たないので、ファイルが選ばれたかをアプリで確かめられないためです。

`required`は各項目のスキーマの末尾に足したので、OpenUI Langの位置引数では`helpText`の次に書きます。もとから`required`を持つ4つの並びは変えておらず、`required`の次が`helpText`です。
