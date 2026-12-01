---
'@k8ordo/framework': patch
---

`'use client'`の`page.tsx`と`layout.tsx`、`not-found.tsx`に、`request`を渡さないようにしました。Client Componentのpropsは、ブラウザで描くためにページに書き込まれるためです。default exportが`'use client'`のモジュールから来ているファイルも同じ扱いです。

serverモードでは、こうしたファイルを置くと、リクエストのすべてのヘッダーとCookieがHTMLとペイロードに入っていました。Reactが`Headers`を名前と値の配列に、`cookies`を`Map`にして書き込むので、エラーも警告も出ません。`HttpOnly`のCookieをページのスクリプトから読め、プロキシが足したヘッダーも訪問者に見えていました。

staticモードでは、`vite dev`でこうしたページを開くたびに、Reactが`Only plain objects can be passed to Client Components from Server Components`を報告していました。読むとエラーになる`request`を、Reactの開発版が渡せないオブジェクトとして扱うためです。この報告は出なくなります。

`PageProps`と`LayoutProps`の型は変えていないので、こうしたファイルで`request`を読むと`undefined`になります。

移行: `'use client'`のページで`request.cookies`を読んでいたアプリは、そのファイルをServer Componentにして、ブラウザで動かす部分をClient Componentに分けてください。Client Componentには、Server Componentで読んだ値だけを渡します。
