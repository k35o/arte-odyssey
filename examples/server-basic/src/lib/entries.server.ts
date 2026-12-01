import 'server-only';
import { env } from '@k8ordo/framework/env';

// ゲストブックの署名。Server Action（sign）と route.ts（api/entries）が
// 同じものを読み書きする。本物ならデータベース
const entries: string[] = [];

export const readEntries = (): readonly string[] => entries;

// 残すのは新しいほうから GUESTBOOK_LIMIT 件
export const addEntry = (name: string): void => {
  entries.push(name);
  entries.splice(0, Math.max(0, entries.length - env.GUESTBOOK_LIMIT));
};

// 書き終えるまでに時間のかかる保存。本物なら遠くのデータベースへの書き込み
export const addEntrySlowly = async (name: string): Promise<void> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 200);
  });
  addEntry(name);
};
