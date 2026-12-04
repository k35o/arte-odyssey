'use client';

import { startTransition, useOptimistic, useState } from 'react';

type Options<T, N extends T> = {
  value: T | undefined;
  defaultValue: T;
  changeAction: ((next: N) => void | Promise<void>) | undefined;
};

type ChangeAction<T, N extends T> = {
  value: T;
  busy: boolean;
  change: (next: N) => void;
  run: (next: N) => Promise<void>;
  reset: (next: T) => void;
};

// N は changeAction に渡す値。部品は readonly の配列を受け取り、新しい配列を渡す
export const useChangeAction = <T, N extends T = T>({
  value,
  defaultValue,
  changeAction,
}: Options<T, N>): ChangeAction<T, N> => {
  const [own, setOwn] = useState(defaultValue);
  const isControlled = value !== undefined;
  const [shown, setShown] = useOptimistic(isControlled ? value : own);
  const [busy, setBusy] = useOptimistic(false);

  const run = async (next: N) => {
    setShown(next);
    if (!isControlled) setOwn(next);
    const result = changeAction?.(next);
    // 待つものが無いときに立てると、同期の state の更新でも待ちの見た目が 1 フレーム瞬く
    if (result instanceof Promise) {
      setBusy(true);
      await result;
    }
  };

  return {
    value: shown,
    busy,
    change: (next) => {
      if (busy) return;
      startTransition(() => run(next));
    },
    run,
    reset: setOwn,
  };
};
