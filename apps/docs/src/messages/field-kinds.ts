import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`field`の関数ごとに、取るオプションと読む値が分かります。値が無いときに何を読むかと、作った時点でエラーになる宣言も分かります。',
  en: 'What each `field` builder takes and what it reads. Also what an absent value reads as, and which declarations throw where they are built.',
});

export const textTitle = message({
  ja: '文字列',
  en: 'Text',
});

export const textKinds = message({
  ja: '`string`、`email`、`url`、`tel`、`password`は文字列を読みます。`email`はHTMLのメールアドレスの形で、`url`は`URL.canParse`で確かめます。',
  en: '`string`, `email`, `url`, `tel` and `password` read a string. `email` is checked by HTML’s email address pattern, and `url` by `URL.canParse`.',
});

export const textLength = message({
  ja: '`minLength`と`maxLength`は、HTMLの属性と同じくUTF-16のコード単位で数えます。空の値は`tooShort`になりません。`pattern`は値全体に`v`フラグで当てます。',
  en: '`minLength` and `maxLength` count UTF-16 code units, as the attributes do, and an empty value is never `tooShort`. `pattern` matches the whole value with the `v` flag.',
});

export const textPassword = message({
  ja: '`password`は`string`と同じように読みます。フォームで`type="password"`の入力欄を作るための種類です。',
  en: '`password` reads as `string` does. It is the kind a form makes a `type="password"` control from.',
});

export const numberTitle = message({
  ja: '数',
  en: 'Numbers',
});

export const numberSpelling = message({
  ja: "`number`と`integer`は、数か、HTMLの数の入力欄が送る綴りの文字列を読みます。`0x10`や`' 2'`、`Infinity`は`badInput`です。",
  en: "`number` and `integer` read a number, or a string in the spelling an HTML number input submits. `0x10`, `' 2'` and `Infinity` are `badInput`.",
});

export const numberStep = message({
  ja: '`integer`は小数を`stepMismatch`として拒みます。`step`は`min`から、`min`が無ければ`0`から数えます。',
  en: '`integer` refuses a fraction as `stepMismatch`. `step` counts from `min`, or from `0` without one.',
});

export const choiceTitle = message({
  ja: '真偽値と選択肢',
  en: 'Booleans and choices',
});

export const choiceBoolean = message({
  ja: "`boolean`は`true`と`false`、文字列の`'true'`と`'false'`だけを読みます。ほかの値は`typeMismatch`です。",
  en: "`boolean` reads `true` and `false`, and the strings `'true'` and `'false'`. Anything else is `typeMismatch`.",
});

export const choiceEnum = message({
  ja: '`enum`は並べた値のどれか1つを読みます。値は`as const`なしでリテラルの型になり、`default`に並べていない値を書くと型エラーです。',
  en: '`enum` reads one of the values it lists. They are literal types without `as const`, and a `default` that is not one of them is a type error.',
});

export const timeTitle = message({
  ja: '日付と時刻',
  en: 'Dates and times',
});

export const timeString = message({
  ja: '`date`は`YYYY-MM-DD`、`time`は`HH:MM`、`datetime`は`YYYY-MM-DDTHH:MM`の文字列を、そのまま読みます。HTMLの入力欄が送る形で、JSONにもそのまま保存できます。',
  en: '`date` reads a `YYYY-MM-DD` string, `time` an `HH:MM` one and `datetime` a `YYYY-MM-DDTHH:MM` one, as they are. That is what the HTML inputs submit, and what JSON keeps.',
});

export const timeRange = message({
  ja: '`2026-02-30`のような無い日付は`badInput`です。`min`と`max`は同じ形の文字列で書き、秒を補ってから比べます。',
  en: 'A date that does not exist, such as `2026-02-30`, is `badInput`. `min` and `max` are strings of the same form, compared with the seconds filled in.',
});

export const fileTitle = message({
  ja: 'ファイル',
  en: 'Files',
});

export const fileRead = message({
  ja: '`file`は`File`を読みます。名前もバイトも無い`File`は、値が無いものとして扱います。`accept`は入力欄の属性になるだけで、読むときには確かめません。',
  en: '`file` reads a `File`. One with no name and no bytes is absent. `accept` becomes the control’s attribute and is not checked on reading.',
});

export const listTitle = message({
  ja: 'リストとオブジェクト',
  en: 'Lists and objects',
});

export const listRead = message({
  ja: '`list`は配列の要素を1つずつ`item`で読みます。値の無い要素は飛ばし、拒んだ要素は理由を残して値から外します。`min`と`max`は残った要素の数です。',
  en: '`list` reads each item of an array as `item`. An absent item is skipped, and a refused one is dropped from the value with its issue. `min` and `max` count the items it kept.',
});

export const listObject = message({
  ja: '`object`は宣言したキーだけを読みます。オプションは取りません。',
  en: '`object` reads its declared keys only. It takes no options.',
});

export const commonTitle = message({
  ja: '必須と文言',
  en: 'Required and messages',
});

export const commonRequired = message({
  ja: '`required: true`は、値が無いことを`valueMissing`として拒みます。`false`の真偽値も、チェックボックスの`required`と同じく拒みます。',
  en: '`required: true` refuses an absent value as `valueMissing`, and a `false` boolean too, as `required` does on a checkbox.',
});

export const commonMessages = message({
  ja: '`messages`は、拒んだ理由ごとにフォームへ出す文言です。文字列か、文字列を返す関数を書きます。関数は表示するときに呼ぶので、`@k8ordo/i18n`の`message()`を渡せば今のロケールの文言になります。',
  en: '`messages` holds the words a form shows, per refusal. Each is a string, or a function that returns one. A function is called where it is shown, so an `@k8ordo/i18n` `message()` follows the current locale.',
});

export const commonList = message({
  ja: '`list`と`object`のほかは、どの種類も両方を取ります。`list`は`messages`だけを取ります。',
  en: 'Every kind but `list` and `object` takes both. `list` takes `messages` only.',
});

export const absentTitle = message({
  ja: '値が無いとき',
  en: 'An absent value',
});

export const absentWhat = message({
  ja: "`undefined`と`null`、空の`File`は値が無いものとして読みます。`''`も、文字列の種類のほかでは値が無いものです。",
  en: "`undefined`, `null` and an empty `File` are absent. So is `''`, for every kind but text.",
});

export const absentReads = message({
  ja: "値が無ければ`default`を読みます。`default`が無ければ、文字列は`''`、真偽値は`false`、リストは`[]`を読み、ほかの種類は`undefined`です。",
  en: "An absent value reads as the `default`. Without one, text reads `''`, a boolean `false`, a list `[]`, and any other kind `undefined`.",
});

export const absentType = message({
  ja: '値の型も同じです。`default`か`required: true`があれば、型から`undefined`が外れます。',
  en: 'The value type says the same: a `default` or `required: true` drops `undefined` from it.',
});

export const refusedTitle = message({
  ja: 'エラーになる宣言',
  en: 'Declarations that throw',
});

export const refusedWhat = message({
  ja: '矛盾した宣言は、作った時点で`field.<kind>:`で始まるエラーになります。`max`より大きい`min`、値の無い`enum`や同じ値を2回並べた`enum`、`v`フラグで読めない`pattern`、自分の制約に合わない`default`がそうです。',
  en: 'A declaration that contradicts itself throws where it is built, with an error that starts `field.<kind>:`: `min` above `max`, an `enum` with no values or a value listed twice, a `pattern` the `v` flag rejects, and a `default` its own constraints refuse.',
});

export const refusedType = message({
  ja: '種類が取らないオプションは型エラーです。型検査をしないファイルから渡しても、作った時点でエラーになります。',
  en: 'An option the kind does not take is a type error, and throws where it is built in a file nobody type-checks.',
});
