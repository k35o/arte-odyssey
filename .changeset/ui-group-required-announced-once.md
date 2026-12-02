---
'@k8ordo/ui': patch
---

必須の`Radio`と`RadioCard`を`<FormControl labelAs="group" required>`で包むと、「必須」を二度読み上げていたのを直しました。見出しの必須の印がグループの名前に入るうえ、各ラジオの`required`も必須として読み上げられていました。

`labelAs="group"`で描く印を、`labelAs="label"`のときと同じく`aria-hidden`にしました。グループの名前はラベルの文字だけになり、たとえば「プラン 必須」は「プラン」になります。必須であることは、各ラジオの`required`が伝えます。見た目は変わりません。

`required`を付けられる要素を持たない部品は、必須の文言を自分で名前に足すようにしました。`CheckboxGroup`、`CheckboxCard`、`RangeSlider`、`FileField`の4つです。`required`と`aria-labelledby`を受け取ると、組み込みの`required`の文言を見えない要素に描き、受け取った`aria-labelledby`の後ろにその要素のidを足します。`FormControl`で包んだときの名前はこれまでと同じで、「フレームワーク 必須」や、`FileField`のボタンの「添付ファイル 必須 ファイルを選択」になります。`CheckboxGroup`と`CheckboxCard`のチェックボックスには、これまでどおり`required`属性を付けません。

`FormControl`を使わず、自分で描いた見出しを`aria-labelledby`で指して`required`を渡していたときは、名前の後ろに必須の文言が加わります。見出しに必須の印を書いていたなら、その印に`aria-hidden`を付けます。
