// 終わらない非同期の transition は、同じ React の後続の transition をすべて待たせる。
// 途中で落ちても後のストーリーを巻き込まないよう、play は finally で finishChange を呼ぶ
let finish = (): void => {};

export const finishChange = (): void => {
  finish();
};

/**
 * 部品の `changeAction` に渡す。返す Promise は play が `finishChange` を呼ぶまで
 * 解決しないので、待っている間の振る舞いを好きなだけ見られる。
 */
export const changeUntilFinished = (_next?: unknown): Promise<void> =>
  new Promise<void>((resolve) => {
    finish = resolve;
  });
