'use client';

import { use, useLayoutEffect, useReducer } from 'react';
import { browser } from 'react-dom';

/**
 * What a resource is keyed by: anything JSON can write. Two keys that write
 * the same JSON read the same entry.
 */
export type ResourceKey =
  | string
  | number
  | boolean
  | null
  | readonly ResourceKey[]
  | { readonly [field: string]: ResourceKey };

export type ResourceOptions<K extends ResourceKey, T> = {
  /**
   * Loads the value for `key`, once per key until `refresh`. It runs in the
   * browser only, during a render, so it reads: a `fetch` of a GET route, a
   * browser API. A Server Function is for changes — it updates the
   * framework's state the moment it is called, and calls queue one at a time.
   */
  readonly load: (key: K) => Promise<T>;
};

type Cache<K extends ResourceKey, T> = {
  readonly read: (key: K, id: string) => Promise<T>;
  readonly listen: (
    id: string,
    rendered: Promise<T>,
    onRefresh: () => void,
  ) => () => void;
};

const cacheOf: unique symbol = Symbol('k8ordo.external.resource');

export type Resource<K extends ResourceKey, T> = {
  /**
   * Loads `key` again, and has every component reading it render the new
   * value. Inside `startTransition` they keep the current value on screen
   * until the new one arrives; outside it, the nearest `<Suspense>` shows its
   * fallback meanwhile. A key nobody reads yet starts loading.
   */
  readonly refresh: (key: K) => void;
  readonly [cacheOf]: Cache<K, T>;
};

const resetters = new Set<() => void>();

/**
 * Defines a value that loads in the browser, read with `useResource`. Each
 * key loads once and is kept for the life of the page, so every component
 * that reads it — and every render of one — gets the same promise, which is
 * what `use()` needs.
 */
export const defineResource = <K extends ResourceKey, T>({
  load,
}: ResourceOptions<K, T>): Resource<K, T> => {
  const promises = new Map<string, Promise<T>>();
  const listeners = new Map<string, Set<() => void>>();
  const start = (key: K, id: string): Promise<T> => {
    const promise = Promise.try(load, key);
    promises.set(id, promise);
    return promise;
  };
  resetters.add(() => {
    promises.clear();
  });
  return {
    refresh: (key) => {
      const id = JSON.stringify(key);
      void start(key, id);
      for (const onRefresh of listeners.get(id) ?? []) onRefresh();
    },
    [cacheOf]: {
      read: (key, id) => promises.get(id) ?? start(key, id),
      listen: (id, rendered, onRefresh) => {
        const own = listeners.get(id) ?? new Set();
        listeners.set(id, own);
        own.add(onRefresh);
        // 描いてから購読するまでの間に refresh されていたら、その分を描き直す
        if (promises.get(id) !== rendered) onRefresh();
        return () => {
          own.delete(onRefresh);
          if (own.size === 0) listeners.delete(id);
        };
      },
    },
  };
};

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

/**
 * Empties every resource's cache, so the next read of any key loads it
 * again. Call it between tests that read the same resource.
 */
export const resetResources = (): void => {
  for (const reset of resetters) reset();
};
