'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

/**
 * `false` while the server renders and while React hydrates, `true` after.
 * For an attribute that must not be in the markup a page shows before its
 * script runs, such as a `popovertarget` that would open a popover whose
 * contents only work with JavaScript.
 */
export const useHydrated = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
