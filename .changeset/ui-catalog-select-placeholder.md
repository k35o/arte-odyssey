---
'@k8ordo/ui': minor
---

生成UIのカタログの`Select`に、任意の`placeholder`を足しました。コンポーネントの`Select`の`placeholder`と同じで、値が空文字の選択肢を先頭に描きます。

これまでカタログの`Select`は、いつも先頭の選択肢を選んだ状態で描かれていました。必須の`Select`でも、利用者が何も選ばないうちから値を持つので、`press`を受け取ったアプリは「先頭を選んだ」と「触っていない」を見分けられませんでした。

```ts
catalog.Select.value.initial({
  name: 'plan',
  label: 'プラン',
  options: [
    { value: 'free', label: '無料' },
    { value: 'pro', label: 'プロ' },
  ],
  placeholder: '選択してください',
}); // ''
```

`placeholder`を書いて`defaultValue`を書かなければ、`value.initial`は空文字を返し、`Select`は何も選んでいない状態から始まります。利用者は、選んだあとで`placeholder`に戻せます。`placeholder`を書かない`Select`はこれまでどおりで、`defaultValue`が無ければ先頭の選択肢から始まります。

`placeholder`を書いた`Select`では、`defaultValue`に空文字も書けます。`catalogPropIssues`は、`placeholder`が描く選択肢の値として受け取ります。

`placeholder`はスキーマの末尾に足したので、OpenUI Langの位置引数では`required`の次に書きます。
