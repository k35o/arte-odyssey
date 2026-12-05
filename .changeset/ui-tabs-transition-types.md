---
'@k8ordo/ui': minor
---

`Tabs`のパネルの入れ替わりを、Tabsが付けるtransitionの種類のときだけ動かすようにしました。タブを選ぶと、transitionに`addTransitionType`で`tabs`と、並びで後ろのタブなら`tabs-forward`、前なら`tabs-backward`が付きます。パネルはそのときだけ、タブのある側から少しずれて入れ替わります。書字方向と縦書きに合わせて向きを変えます。

これまでのパネルは、どのtransitionでも入れ替わるたびにクロスフェードしていました。ページの移動（routerの`navigation-*`）やアプリ自身のtransitionでは動かなくなります。`prefers-reduced-motion`では、これまでどおり動きません。アプリの`<ViewTransition>`も同じ種類の名前で動きを付けられます。
