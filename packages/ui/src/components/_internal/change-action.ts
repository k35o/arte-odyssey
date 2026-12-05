'use client';

import {
  addTransitionType,
  startTransition,
  useOptimistic,
  useState,
} from 'react';

type Options<T, N extends T> = {
  value: T | undefined;
  defaultValue: T;
  changeAction: ((next: N) => void | Promise<void>) | undefined;
};

type ChangeAction<T, N extends T> = {
  value: T;
  busy: boolean;
  change: (next: N, types?: readonly string[]) => void;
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

  const run = async (next: N, types: readonly string[] = []) => {
    for (const type of types) addTransitionType(type);
    setShown(next);
    // 制御されていても自分の値を transition で更新する。React は transition の
    // lane が root に残っている間しか addTransitionType の種類を覚えず、
    // 外部ストアの値（useSyncExternalStore）は同期の更新で届くので、制御する
    // 側の更新だけでは種類が捨てられる
    setOwn(next);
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
    change: (next, types) => {
      if (busy) return;
      startTransition(() => run(next, types));
    },
    run: (next) => run(next),
    reset: setOwn,
  };
};
