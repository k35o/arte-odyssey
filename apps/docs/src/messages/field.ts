import { message } from '@k8ordo/i18n';

export const description = message({
  ja: '値の種類と制約、既定値、フォームに出す文言を1回だけ宣言します。宣言はただのデータで、`@k8ordo/state`はURLやストレージの値として、`@k8ordo/form`は入力欄として、`@k8ordo/framework`はパラメータや環境変数として読みます。',
  en: 'Declare a value once: its kind, its constraints, its default, and the words a form shows. The declaration is plain data, which `@k8ordo/state` reads as a URL or stored value, `@k8ordo/form` as a field, and `@k8ordo/framework` as a parameter or an environment variable.',
});

export const tagline = message({
  ja: '種類と制約を1回だけ書く、値の宣言',
  en: 'A value’s kind and constraints, declared once',
});

export const claimDataTitle = message({
  ja: 'ただのデータ',
  en: 'Plain data',
});

export const claimDataBody = [
  message({
    ja: "`field.integer({ min: 1, default: 1 })`が返すのは、`{ '~kind': 'integer', min: 1, default: 1 }`という凍結したオブジェクトです。関数もクラスも持ちません。",
    en: "`field.integer({ min: 1, default: 1 })` returns `{ '~kind': 'integer', min: 1, default: 1 }`, a frozen object. It holds no function and no class.",
  }),
  message({
    ja: 'どのパッケージも同じデータを読むので、1つの宣言を2つの場所で使えます。読み取りの変換やunionはありません。日付は`YYYY-MM-DD`の文字列のまま読みます。',
    en: 'Every package reads the same data, so one declaration can serve two places. There is no transform and no union. A date is read as its `YYYY-MM-DD` string.',
  }),
] as const;

export const claimTypesTitle = message({
  ja: '宣言から決まる値の型',
  en: 'Value types from the declaration',
});

export const claimTypesBody = [
  message({
    ja: '`ValueOf`と`ValuesOf`が、宣言が読む値の型を返します。`default`か`required: true`があれば`undefined`が外れ、`enum`の値は`as const`なしでリテラルの型になります。',
    en: '`ValueOf` and `ValuesOf` give the type of what a declaration reads. A `default` or `required: true` drops `undefined`, and an `enum`’s values are literal types without `as const`.',
  }),
  message({
    ja: '種類が取らないオプションは型エラーです。`max`より大きい`min`のような矛盾は、宣言を作った時点でエラーになります。',
    en: 'An option the kind does not take is a type error. A contradiction such as `min` above `max` throws where the declaration is built.',
  }),
] as const;

export const claimFlagsTitle = message({
  ja: 'ブラウザと同じ理由の名前',
  en: 'Refusals named as the browser names them',
});

export const claimFlagsBody = [
  message({
    ja: '値を拒む理由は、HTMLの`ValidityState`と同じ`tooShort`や`rangeUnderflow`で表します。フォームでは、ブラウザとサーバーで同じ文言を出せます。',
    en: 'A refusal is named by the same flag HTML’s `ValidityState` uses, such as `tooShort` or `rangeUnderflow`. A form shows one message for it on both the browser and the server.',
  }),
  message({
    ja: '`read`はエラーを投げず、読めた値と拒んだ理由の一覧を返します。`explain`は拒んだ理由を英語で説明し、値そのものは書きません。',
    en: '`read` never throws: it returns what it read and the list of refusals. `explain` words a refusal in English without the value itself.',
  }),
] as const;

export const navKinds = message({
  ja: '種類',
  en: 'Kinds',
});

export const navReading = message({
  ja: '読み取り',
  en: 'Reading',
});

export const navReference = message({
  ja: 'API',
  en: 'API',
});
