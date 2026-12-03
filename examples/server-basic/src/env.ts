import { field } from '@k8ordo/framework';

// サーバーだけが読む変数。@k8ordo/framework/env の env から、宣言が読んだ値を読む
export const server = field.object({
  GUESTBOOK_LIMIT: field.integer({ min: 1, default: 100 }),
});

// ブラウザも読む変数。名前は Vite の envPrefix（VITE_）で始め、import.meta.env から読む
export const client = field.object({
  VITE_SIGN_LABEL: field.string({ default: 'sign' }),
});
