import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/field`で一覧の絞り込みの値を宣言し、その値の型を作り、外から届いた値を読みます。',
  en: 'Declare the values of a list’s filter with `@k8ordo/field`, name their type, and read a value that came from outside.',
});

export const installTitle = message({
  ja: 'インストール',
  en: 'Install',
});

export const installNothing = message({
  ja: '`@k8ordo/field`は何もimportしません。Reactにも依らないので、サーバーでもブラウザでも`vite.config.ts`でも同じ宣言を読み込めます。',
  en: '`@k8ordo/field` imports nothing, React included, so a declaration module loads on the server, in the browser and in `vite.config.ts` alike.',
});

export const declareTitle = message({
  ja: '値の宣言',
  en: 'Declaring the values',
});

export const declareBuilder = message({
  ja: '`field`には種類ごとの関数があります。関数の名前が種類を、オプションが制約と既定値を表します。',
  en: '`field` has one builder per kind. The builder names the kind, and its options the constraints and the default.',
});

export const declareEnumCallout = message({
  ja: '値は`as const`なしでリテラルの型になる',
  en: 'The values are literal types without `as const`',
});

export const declareData = message({
  ja: '戻り値は凍結したオブジェクトです。宣言を受け取るパッケージは、このデータを読みます。',
  en: 'What a builder returns is a frozen object, which a package that takes the declaration reads.',
});

export const typeTitle = message({
  ja: '値の型',
  en: 'The value type',
});

export const typeValuesOf = message({
  ja: '`ValuesOf`は宣言のオブジェクトから、読んだ値の型を作ります。1つの宣言なら`ValueOf`です。',
  en: '`ValuesOf` makes the type of the values a record of declarations reads. For one declaration, use `ValueOf`.',
});

export const typeAbsent = message({
  ja: "`page`と`sort`は`default`があるので、`undefined`を含みません。`q`は文字列なので、値が無いときは`''`を読みます。",
  en: "`page` and `sort` have a `default`, so neither includes `undefined`. `q` is text, which reads `''` when there is no value.",
});

export const readTitle = message({
  ja: '値の読み取り',
  en: 'Reading a value',
});

export const readIssues = message({
  ja: '`read`は、宣言に合わない部分を既定値に置き換えた値と、合わなかった理由の一覧を返します。エラーは投げません。',
  en: '`read` returns the value with every refused part replaced by its default, and the list of refusals. It never throws.',
});

export const readFlag = message({
  ja: '理由の`flag`は、HTMLの`ValidityState`と同じ名前です。`page`の`0`は`min`を下回るので`rangeUnderflow`になります。',
  en: 'A refusal’s `flag` is named as HTML’s `ValidityState` names it. `page` of `0` is below `min`, so it is `rangeUnderflow`.',
});

export const handTitle = message({
  ja: '宣言を渡す先',
  en: 'Where a declaration goes',
});

export const handIntro = message({
  ja: '多くの場合、値は自分で読まずに、宣言をほかのパッケージに渡します。',
  en: 'Usually a declaration is handed to another package rather than read by hand.',
});

export const handState = message({
  ja: 'URLやストレージの値：',
  en: 'A URL or stored value: ',
});

export const handForm = message({
  ja: 'フォームの入力欄：',
  en: 'A form’s fields: ',
});

export const handFramework = message({
  ja: 'ルートのパラメータと環境変数：',
  en: 'A route’s parameters and environment variables: ',
});

export const handRange = message({
  ja: '受け付ける宣言の範囲は、渡す先によって違います。状態は`password`を、フォームは既定値が`true`の真偽値を拒みます。どちらも型エラーになり、型を通らずに渡すと、定義を作った時点で名前を挙げたエラーになります。',
  en: 'Which declarations a package takes depends on the place. A state refuses a `password`, and a form a boolean that defaults to `true`. Either is a type error, and one that gets past the types throws as the definition is made, naming the field.',
});
