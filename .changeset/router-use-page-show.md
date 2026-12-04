---
'@k8ordo/router': minor
---

ページが表示されたときにcallbackを呼ぶ`usePageShow`を足しました。閲覧数を数える処理や、計測ツールにページビューを送る処理を、アプリに`useEffect`を書かずに書けます。ルートレイアウトに置けばすべてのページで呼ばれ、ページに置けばそのページだけで呼ばれます。

```tsx
usePageShow(({ url }) => {
  gtag('event', 'page_view', { page_location: url.href });
});
```

- 呼ぶのは、文書の読み込み（hydrateのとき）、別のページへの移動、バックフォワードキャッシュからの復元のときです。戻る/進むも移動に含みます。
- クエリやフラグメントだけの変更、`refresh(url)`での読み直し、読み込み中に取り消した移動では呼びません。
- 新しいページを描画したあとに、1つのコンポーネントで1回の表示につき1回だけ呼びます。Strict Modeや`<Activity>`でeffectが付け直されても、同じ表示ではもう呼びません。
- callbackは`{ url, navigationType }`を受け取ります。文書の読み込みでは、`navigation.activation`の種類とURLです。
- `<Router>`の下か、`@k8ordo/framework`が描くページの中で呼びます。それ以外では`usePageShow: no <Router> above it, and no page rendered by @k8ordo/framework around it`のエラーになります。

`useInterceptedNavigation`は、`generation`に加えて`shown`を返すようになりました。`useInterceptedNavigation`で自分のホストを作るアプリは、`<NavigationGeneration>`と並べて`<ShownPage value={shown}>`で配ってください。配らないと、その下の`usePageShow`はエラーになります。
