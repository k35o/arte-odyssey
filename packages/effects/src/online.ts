'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void): (() => void) => {
  const controller = new AbortController();
  window.addEventListener('online', onChange, { signal: controller.signal });
  window.addEventListener('offline', onChange, { signal: controller.signal });
  return () => {
    controller.abort();
  };
};
const isOnline = (): boolean => navigator.onLine;
const assumeOnline = (): boolean => true;

/**
 * Whether the browser has a network connection, as `navigator.onLine` says,
 * following its `online` and `offline` events. `true` on the server and while
 * hydrating.
 */
export const useOnline = (): boolean =>
  useSyncExternalStore(subscribe, isOnline, assumeOnline);
