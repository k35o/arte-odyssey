import { z } from 'zod';

// サーバーだけが読む変数。@k8ordo/framework/env の env から、スキーマが作った値を読む
export const server = z.object({
  GUESTBOOK_LIMIT: z.coerce.number().int().positive().default(100),
});

// ブラウザも読む変数。名前は Vite の envPrefix（VITE_）で始め、import.meta.env から読む
export const client = z.object({
  VITE_SIGN_LABEL: z.string().min(1).default('sign'),
});
