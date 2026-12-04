import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`@k8ordo/field`がexportする関数と型の一覧です。どれも`@k8ordo/field`からimportします。',
  en: 'The functions and types `@k8ordo/field` exports, all imported from `@k8ordo/field`.',
});

export const fieldSummary = message({
  ja: '値を1つ宣言します。関数の名前が種類を、オプションが制約と既定値を表します。戻り値は凍結したデータです。',
  en: 'Declares one value: the builder names its kind, and the options its constraints and default. What it returns is frozen data.',
});

export const fieldRequired = message({
  ja: '値が無いことを`valueMissing`として拒みます。`field.list()`と`field.object()`は取りません。',
  en: 'Refuses an absent value as `valueMissing`. `field.list()` and `field.object()` do not take it.',
});

export const fieldDefault = message({
  ja: '値が無いときに読む値。',
  en: 'What an absent value reads as.',
});

export const fieldLength = message({
  ja: '文字列の種類の長さ。UTF-16のコード単位で数えます。',
  en: 'The length of a text kind, counted in UTF-16 code units.',
});

export const fieldPattern = message({
  ja: '文字列の種類の値全体に当てはめる正規表現。`v`フラグで読みます。',
  en: 'A regular expression a text kind’s whole value must match, read with the `v` flag.',
});

export const fieldRange = message({
  ja: '数値の範囲、日付や時刻の範囲（`"2026-01-01"`のような文字列）、`field.list()`の個数。',
  en: 'A number’s range, a date’s or a time’s range (a string such as `"2026-01-01"`), or the item count of a `field.list()`.',
});

export const fieldStep = message({
  ja: '数値の刻み。`min`から数えます。',
  en: 'A number’s step, counted from `min`.',
});

export const fieldAccept = message({
  ja: '`field.file()`の`accept`。フォームの入力欄の属性になるだけで、ファイルの種類は確かめません。',
  en: 'The `accept` of `field.file()`. It becomes the form control’s attribute; the type is not checked.',
});

export const fieldMessages = message({
  ja: '値を拒む理由ごとの文言。キーは`valueMissing`や`tooLong`、リストの`tooFew`と`tooMany`です。文字列か、文字列を返す関数を書きます。',
  en: 'A message per reason a value is refused, keyed by `valueMissing`, `tooLong` and the rest, or a list’s `tooFew` and `tooMany`. Each is a string, or a function that returns one.',
});

export const fieldCaveats = [
  message({
    ja: '`required: true`か`default`のある数値、選択肢、日付、時刻は、値の型から`undefined`が外れます。`required: true`のファイルも同じです。',
    en: 'A number, choice, date or time with `required: true` or a `default` drops `undefined` from its value type, as does a file with `required: true`.',
  }),
  message({
    ja: '矛盾した宣言は、その場で`field.<kind>: …`のエラーになります。その種類が取らないオプション、`max`より大きい`min`、自分の制約に合わない`default`がそうです。',
    en: 'A declaration that contradicts itself throws where it is written, as `field.<kind>: …`: an option its kind does not take, `min` above `max`, a `default` its own constraints refuse.',
  }),
  message({
    ja: '宣言の型は、渡した`required: true`と`messages`、真偽値の`default: true`を持ちます。宣言を受け取るパッケージは、これで受け付けない宣言を型エラーにします。',
    en: 'A declaration’s type keeps `required: true`, `messages` and a boolean’s `default: true` as given, which is how a package that takes declarations refuses one by type.',
  }),
] as const;

export const readSummary = message({
  ja: '置き場所が持つものを、宣言のとおりに読みます。エラーは投げません。',
  en: 'Reads what a place holds the way the declaration says. It never throws.',
});

export const readDeclaration = message({
  ja: '読むときの宣言。',
  en: 'The declaration to read with.',
});

export const readInput = message({
  ja: '文字列、文字列の配列、または値そのもの。',
  en: 'A string, a list of strings, or the value itself.',
});

export const readReturns = message({
  ja: '拒んだ部分を既定値に置き換えた`value`と、拒んだ理由の`issues`。',
  en: 'The `value`, with every refused part replaced by its default, and the `issues`.',
});

export const writeSummary = message({
  ja: '値を、URLのパラメータに書く文字列の配列にします。',
  en: 'Spells a value as the strings a URL parameter holds.',
});

export const writeValue = message({
  ja: '書く値。',
  en: 'The value to spell.',
});

export const writeReturns = message({
  ja: '既定値なら空の配列、リストなら要素ごとに1つ。宣言で書けない値には`null`。',
  en: 'None at the default, one per item of a list, and `null` for a value the declaration cannot spell.',
});

export const explainSummary = message({
  ja: '拒んだ理由を、開発者向けに英語で説明します。拒んだ値は書きません。',
  en: 'Words a refusal in English for the developer, without the refused value.',
});

export const explainIssue = message({
  ja: '`read`が返した`issues`の1つ。',
  en: 'One of the `issues` `read` returned.',
});

export const explainReturns = message({
  ja: '`is below 1`のような英語の文。',
  en: 'An English phrase such as `is below 1`.',
});

export const valuesOfSummary = message({
  ja: '宣言のオブジェクトが読む値の型です。1つの宣言には`ValueOf`を使います。',
  en: 'The type of the values a record of declarations reads. For one declaration, use `ValueOf`.',
});

export const fieldTypeSummary = message({
  ja: '読む値の型と、宣言のデータの型を持つ宣言の型です。宣言を受け取る関数の引数に使います。',
  en: 'The type of a declaration: the value it reads, and the data it is. Use it for a parameter that takes a declaration.',
});

export const issueSummary = message({
  ja: '`read`が拒んだ理由の1つです。',
  en: 'One refusal `read` returned.',
});

export const issuePath = message({
  ja: '読んだ値から、拒んだ値までのキーとリストの位置。',
  en: 'The keys and list indexes from the value read down to the one refused.',
});

export const issueFlag = message({
  ja: '拒んだ理由。HTMLの`ValidityState`と同じ名前に、`tooFew`と`tooMany`を足したもの。',
  en: 'Why it was refused: a `ValidityState` flag, or `tooFew` and `tooMany`.',
});

export const issueField = message({
  ja: '拒んだ宣言。',
  en: 'The declaration that refused it.',
});
