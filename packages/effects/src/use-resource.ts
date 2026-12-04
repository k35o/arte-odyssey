'use client';

import { use, useLayoutEffect, useReducer } from 'react';
import { browser } from 'react-dom';

import { cacheOf } from './resource';
import type { Resource, ResourceKey } from './resource';

/**
 * Reads `resource` for `key` with `use()`: the component suspends until the
 * value arrives, and a rejection goes to the nearest error boundary. Needs a
 * `<Suspense>` above it.
 *
 * The server renders that `<Suspense>`'s fallback and leaves the rest to the
 * browser (`browser()` from `react-dom`), so a load never runs on the server,
 * where one cache would be shared by every request. To keep the current value
 * on screen while a new key loads, pass a key from `useDeferredValue`.
 */
export const useResource = <K extends ResourceKey, T>(
  resource: Resource<K, T>,
  key: K,
): T => {
  use(
    browser(
      'useResource: a resource loads in the browser only, so the server renders the nearest <Suspense> fallback',
    ),
  );
  const cache = resource[cacheOf];
  const id = JSON.stringify(key);
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const promise = cache.read(key, id);
  // passive effect は値を画面に出した後の別のタスクで走り、その間の refresh を取りこぼす。
  // 取りこぼした分の再描画は refresh を呼んだ transition の外になり、fallback に戻る。
  // 購読はコミットと同じタスクで張る
  useLayoutEffect(
    () => cache.listen(id, promise, rerender),
    [cache, id, promise],
  );
  return use(promise);
};
