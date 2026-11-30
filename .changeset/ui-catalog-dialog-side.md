---
'@k8ordo/ui': major
---

生成UIのカタログの`Dialog`に`side`を足しました。`'center'`（既定）か`'bottom'`で、`Dialog`コンポーネントの`side`と同じです。これまでカタログの`Dialog`はいつも中央に開き、下端から出すには`Modal`の`side`を使うしかありませんでした。OpenUI Langの位置引数では`title`の次が`side`になり、子はその次の4番目に移ります。

`Dialog`と`Drawer`の説明も、今のコンポーネントに合わせて書き直しました。`Dialog`は中央か下端に開くこと、`Drawer`は左右の端に開くこと、どちらも`title`の見出しと閉じるボタンを持つことを書いています。

移行するときは、保存したOpenUI Langの文字列で、`Dialog`の子の前に`side`を書き足します。`Dialog("開く", "確認", [body])`は、`Dialog("開く", "確認", null, [body])`にします。名前で書く形式（json-render、A2UI）には影響しません。
