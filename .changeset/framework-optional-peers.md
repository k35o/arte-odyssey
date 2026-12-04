---
'@k8ordo/framework': patch
---

`@k8ordo/state`と`@k8ordo/i18n`を任意のpeerとして宣言しました。生成するルート表は、`search`をexportするページがあると`@k8ordo/state/internal`から`urlReader`をimportし、`src/i18n.ts`があると`@k8ordo/i18n`の`Register`を拡張します。これまではどちらもpeerに無く、frameworkと合わない版を入れてもパッケージマネージャーが警告しませんでした。使わないアプリが入れる必要はありません。
