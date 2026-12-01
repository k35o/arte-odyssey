---
'@k8ordo/ui': minor
---

生成UIのカタログの`Radio`、`RadioCard`、`ListBox`は、`defaultValue`を書かなければ何も選んでいない状態から始まるようになりました。これまでは先頭の選択肢を選んだ状態で描いていました。

`defaultValue`を書いていない`Radio`、`RadioCard`、`ListBox`は、描かれる画面と伝わる値が変わります。`value.initial(props)`は、先頭の選択肢の値ではなく空文字を返します。`Radio`と`RadioCard`はどの選択肢も選ばれず、`ListBox`のボタンには組み込みの文言が出ます。日本語では「選択してください」です。先頭を選んだ状態から始めるには、`defaultValue`に先頭の選択肢の値を書きます。

```ts
const props = {
  name: 'size',
  label: 'サイズ',
  options: [
    { value: 's', label: 'S' },
    { value: 'm', label: 'M' },
  ],
};

catalog.Radio.value.initial(props); // ''（4.0.0では's'）
catalog.Radio.value.initial({ ...props, defaultValue: 's' }); // 's'
```

コンポーネントの`Radio`、`RadioCard`、`ListBox`は、もとから`defaultValue`が無ければ何も選びません。先頭から始めていたのはカタログだけでした。`required`を書いた`Radio`と`RadioCard`も、利用者が選ぶ前から値を持つので、`press`を受け取ったアプリは「先頭を選んだ」と「触っていない」を見分けられませんでした。これからは、空文字が「まだ選んでいない」を表します。

`Select`は変わりません。`<select>`はいつもどれかの選択肢を見せるので、`placeholder`を書かないかぎり先頭の選択肢から始まります。

あわせて、カタログの`ListBox`の描画を直しました。選んだあとで形式の状態が空文字に戻っても、前に選んだ選択肢を表示し続けていました。空文字のときは、選ぶよう促す文言に戻ります。
