import { z } from 'zod';

// ビルドだけが読む変数。静的ビルドはページを書く間に、.env も含めて読む。
// @k8ordo/framework/env の env から、スキーマが作った値を読む
export const server = z.object({
  FEED_TITLE: z.string().min(1).default('products'),
});

// ブラウザも読む変数。名前は Vite の envPrefix（VITE_）で始め、import.meta.env から読む
export const client = z.object({
  VITE_COUNTER_LABEL: z.string().min(1).default('count'),
});
