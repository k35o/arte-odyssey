'use client';

import { useEffect, useEffectEvent } from 'react';

/**
 * Calls `handler` with each `type` event `window` receives while the
 * component is mounted. The handler is the latest render's, so it reads
 * current props and state without the listener being added again. `null`
 * listens to nothing.
 *
 * An element's own events need no hook: its `on*` prop, or a ref callback
 * that adds the listener and returns the cleanup.
 */
export const useWindowEvent = <K extends keyof WindowEventMap>(
  type: K | null,
  handler: (event: WindowEventMap[K]) => void,
): void => {
  const onEvent = useEffectEvent(handler);
  useEffect(() => {
    if (type === null) return undefined;
    const controller = new AbortController();
    window.addEventListener(
      type,
      (event) => {
        onEvent(event);
      },
      { signal: controller.signal },
    );
    return () => {
      controller.abort();
    };
  }, [type]);
};

/**
 * Calls `handler` with each `type` event `document` receives while the
 * component is mounted, the latest render's handler each time. `null`
 * listens to nothing.
 */
export const useDocumentEvent = <K extends keyof DocumentEventMap>(
  type: K | null,
  handler: (event: DocumentEventMap[K]) => void,
): void => {
  const onEvent = useEffectEvent(handler);
  useEffect(() => {
    if (type === null) return undefined;
    const controller = new AbortController();
    document.addEventListener(
      type,
      (event) => {
        onEvent(event);
      },
      { signal: controller.signal },
    );
    return () => {
      controller.abort();
    };
  }, [type]);
};
