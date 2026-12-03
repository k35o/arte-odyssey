import { field } from '@k8ordo/framework';

// ビルドだけが読む変数。静的ビルドはページを書く間に、.env も含めて読む。
// @k8ordo/framework/env の env から、宣言が読んだ値を読む
export const server = field.object({
  FEED_TITLE: field.string({ default: 'products' }),
});

// ブラウザも読む変数。名前は Vite の envPrefix（VITE_）で始め、import.meta.env から読む
export const client = field.object({
  VITE_COUNTER_LABEL: field.string({ default: 'count' }),
});
