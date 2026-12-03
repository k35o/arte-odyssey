import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`url`に置く状態のフィールドを宣言できるようになります。URLはリンクを渡した相手に同じ画面を見せますが、文字列しか運ばず、誰でも書き換えられます。',
  en: 'You will be able to declare the `url` fields of a page state. A URL shows the same screen to whoever gets the link, but it carries only strings, and anyone can edit it.',
});

export const absenceTitle = message({
  ja: '既定値',
  en: 'Defaults',
});

export const absenceDefault = message({
  ja: 'フィールドを足す前に作られたリンクも開かれるので、URLのパラメータは欠けていることがあります。欠けたフィールドは、`default`に書いた値を読みます。',
  en: 'Links made before a field existed still get opened, so a URL parameter can be missing. A missing field reads as the `default` it declares.',
});

export const absenceEmpty = message({
  ja: "`default`を書かなければ、種類ごとの空の値を読みます。文字列は`''`、真偽値は`false`、配列は`[]`です。上の`sort`のように空の値の無い種類は`undefined`を読み、型にも`undefined`が入ります。",
  en: "Without a `default`, a field reads its kind’s empty value: `''` for text, `false` for a boolean, `[]` for a list. A kind with no empty value, like `sort` above, reads as `undefined`, and its type includes `undefined`.",
});

export const typesTitle = message({
  ja: 'パラメータの型',
  en: 'Parameter types',
});

export const typesLead = message({
  ja: 'URLの文字列をどう読むかは、フィールドの種類で決まります。',
  en: 'A field’s kind decides how its value is read from the URL’s strings.',
});

export const typesString = message({
  ja: '文字列：`field.string()`で宣言します。選択肢が決まっていれば`field.enum()`です。',
  en: 'Strings: `field.string()`, or `field.enum()` for a fixed set of choices.',
});

export const typesNumber = message({
  ja: '数：`field.number()`か`field.integer()`で宣言します。`?page=2`の`"2"`が`2`になります。読むのはHTMLの数の入力欄が送る綴りだけで、`0x10`や`Infinity`は読めません。',
  en: 'Numbers: `field.number()` or `field.integer()`, which turn the `"2"` of `?page=2` into `2`. Only the spelling an HTML number input submits is read, so `0x10` and `Infinity` are not.',
});

export const typesBoolean = message({
  ja: '真偽値：`field.boolean()`で宣言します。`"true"`と`"false"`だけを読み、`true`を`"true"`と書きます。`yes`や`1`のような別の綴りを読ませる方法はありません。',
  en: 'Booleans: `field.boolean()`, which reads only `"true"` and `"false"` and writes `true` as `"true"`. There is no way to accept another spelling such as `yes` or `1`.',
});

export const typesDate = message({
  ja: "日付：`field.date()`で宣言します。値は`Date`ではなく、`'2026-12-03'`のような文字列のままです。`field.time()`と`field.datetime()`も同じです。",
  en: "Dates: `field.date()`. The value stays a string such as `'2026-12-03'`, never a `Date`. `field.time()` and `field.datetime()` work the same way.",
});

export const typesList = message({
  ja: '配列：`field.list()`で要素の種類を包みます。同じ名前のパラメータを繰り返して書き（`?tags=sale&tags=new`）、パラメータが無ければ`[]`です。',
  en: 'Arrays: `field.list()` around the item’s kind, written as the same parameter repeated (`?tags=sale&tags=new`). With no parameter, the value is `[]`.',
});

export const typesRepeated = message({
  ja: '配列ではないフィールドのパラメータが繰り返されたときは、最初の値を読みます。`update()`は定義に無いパラメータを書き換えないので、`utm_source`のようなほかの用途のパラメータと並べられます。',
  en: 'When the parameter of a field that is not an array is repeated, the first value is read. `update()` leaves parameters the definition does not declare untouched, so they can sit next to one like `utm_source`.',
});

export const refusedTitle = message({
  ja: '拒まれる書き方',
  en: 'Refused declarations',
});

export const refusedList = message({
  ja: 'URLの`field.list()`には`default`を付けられません。パラメータが無いことと空の配列は同じURLなので、既定値があると空の配列を書けないからです。定義を作った時点で、`definePageState: url field "tags" is a list with a default`で始まるエラーになります。',
  en: 'A `field.list()` in the URL takes no `default`. An absent parameter and an empty array are the same URL, so with a default an empty array could never be written. The definition throws as it is made, with an error beginning `definePageState: url field "tags" is a list with a default`.',
});

export const refusedObject = message({
  ja: '`field.object()`も、文字列で書けない要素の配列も、URLには置けません。エラーは`definePageState: url field "price" is an object`のように、フィールドの名前を挙げます。フィールドを分けるか、`entry`に置きます。',
  en: 'Neither a `field.object()` nor a list of items no string can spell fits in the URL. The error names the field: `definePageState: url field "price" is an object`. Split it into fields, or keep it in `entry`.',
});

export const refusedWrite = message({
  ja: 'URLに書けない値は、書こうとした時点で拒まれます。`field.integer()`のフィールドに文字列を渡すと、`update()`や`href`がエラーになります。`update()`のエラー文は`update: url field "page" holds a string`で始まります。',
  en: 'A value no URL can carry is refused the moment something writes it. Hand a `field.integer()` field a string, and `update()` or `href` throws. From `update()`, the error begins `update: url field "page" holds a string`.',
});

export const salvageTitle = message({
  ja: '宣言に合わない値',
  en: 'Values a field refuses',
});

export const salvageField = message({
  ja: '宣言に合わない値は、そのフィールドだけが既定値に戻ります。ほかのフィールドは読めた値を保ちます。読むときにエラーにはなりません。',
  en: 'A value its field refuses resets only that field to its default. The other fields keep what they read. Reading never throws.',
});

export const salvageList = message({
  ja: "配列は、読めた要素だけを残します。`tags=sale&tags=old`の`old`は選択肢に無いので落ち、`['sale']`が残ります。",
  en: "A list keeps the items it accepts. In `tags=sale&tags=old`, `old` is not one of the choices, so it is dropped and `['sale']` remains.",
});

export const salvageCombination = message({
  ja: 'フィールドの宣言は、1つの値だけを決めます。2つのフィールドにまたがる検証や、読んだ値の変換はありません。`min`が`max`より大きいURLも、それぞれの値が合っていればそのまま読みます。組み合わせは、読んだあとでアプリが直してください。',
  en: 'A field declares one value and nothing more. There is no check across two fields and no transform of a value read. A URL whose `min` is above its `max` reads as it is, as long as each value fits. Correct the combination in the app after reading it.',
});

export const canonicalTitle = message({
  ja: 'URLの正規化',
  en: 'Canonical URLs',
});

export const canonicalOmit = message({
  ja: '`href`は、既定値と同じフィールドをクエリから省きます。同じ状態からはいつも同じ、いちばん短いURLができます。同じ状態を指すリンクやブックマーク、キャッシュのキーが一致します。',
  en: '`href` leaves out every field that sits at its default. The same state always gives the same, shortest URL. Links, bookmarks and cache keys that point at the same state agree.',
});

export const canonicalForm = message({
  ja: '正規の形になるのは、`href`と`update()`が書いたURLだけです。GETフォームは名前を持つ欄をすべて送るので、空の検索欄は`q=`、既定値のままの欄は`min=0`のようにURLに残ります。読む値は同じですが、URLは正規の形より長くなり、ページはそれを書き直しません。',
  en: 'Only the URLs `href` and `update()` write are in the canonical form. A GET form submits every named field, so an empty search box stays in the URL as `q=` and a field at its default as `min=0`. The values read are the same, but the URL is longer than the canonical one, and the page does not rewrite it.',
});

export const canonicalOrder = message({
  ja: 'パラメータは、定義に書いた順に並びます。既定値を手で書いた`?page=1`のようなURLも、省いたURLと同じ値に読めます。`url`の値を変える次の`update()`がクエリを書き直すとき、この`page=1`は省かれます。',
  en: 'Parameters follow the order the definition declares them in. A URL with a hand-written default such as `?page=1` reads to the same values as one without it. The next `update()` that changes a `url` value rewrites the query without that `page=1`.',
});

export const demoTitle = message({
  ja: 'クエリの読み取りデモ',
  en: 'Query reading demo',
});

export const demoDescription = message({
  ja: '入力したクエリを上の`catalogState`と同じ定義の`parseUrl`で読み、`href`で作り直したクエリと並べて表示します（このページのURLは変わりません）。',
  en: 'The query you type is read by `parseUrl` on the same definition as `catalogState` above, next to the query `href` writes back from it (this page’s own URL is left alone).',
});

export const demoSteps = [
  message({
    ja: '`page=2`を`page=0`に書き換えると、`page`だけが既定値の`1`に戻り、`q`は`"lamp"`のまま残ります。',
    en: 'Change `page=2` to `page=0`. Only `page` falls back to its default `1`, and `q` stays `"lamp"`.',
  }),
  message({
    ja: '末尾に`&inStock=yes`を足しても、`inStock`は`false`のままです。`yes`を`true`に変えると`true`になり、作り直したクエリにも`inStock=true`と書かれます。',
    en: 'Add `&inStock=yes` to the end. `inStock` stays `false`. Change `yes` to `true`, and it becomes `true`; the rebuilt query spells it `inStock=true`.',
  }),
  message({
    ja: "さらに`&tags=sale&tags=new`を足すと、`tags`が配列として読まれます。`new`を`old`に変えると、選択肢に無い`old`だけが落ち、`['sale']`が残ります。",
    en: "Add `&tags=sale&tags=new` as well, and `tags` reads as an array. Change `new` to `old`, a value outside the choices, and only `old` is dropped: `['sale']` remains.",
  }),
] as const;

export const demoLabel = message({
  ja: 'クエリ',
  en: 'Query',
});

export const demoCanonical = message({
  ja: '作り直したクエリ',
  en: 'Rebuilt query',
});

export const demoEmpty = message({
  ja: '空（すべて既定値）',
  en: 'empty (all defaults)',
});
