'use client';

import { useCallback, useEffect, useEffectEvent, useRef } from 'react';

export type BroadcastChannelOptions<T> = {
  /**
   * Turns what arrived into a message, or returns `undefined` to drop it.
   * Another tab is outside this code's control — an older deployment, or a
   * page that reused the name — so what it sends is parsed, never trusted.
   */
  readonly parse: (data: unknown) => T | undefined;
  /** Called with each message another tab sends, once `parse` accepts it. */
  readonly onMessage?: (message: T) => void;
};

/**
 * Joins the `BroadcastChannel` called `name` while the component is mounted,
 * and returns the function that posts a message to the other tabs on it. A
 * tab never receives its own messages. `null` joins nothing, and posting
 * then — or before the component has mounted — sends nothing.
 */
export const useBroadcastChannel = <T>(
  name: string | null,
  { parse, onMessage }: BroadcastChannelOptions<T>,
): ((message: T) => void) => {
  // 送る関数はイベントハンドラから呼ばれ、いま開いているチャンネルを指す必要がある。
  // チャンネルは effect が開いて閉じるので、その 1 つを ref で受け渡す
  const channel = useRef<BroadcastChannel | null>(null);
  const receive = useEffectEvent((data: unknown) => {
    if (onMessage === undefined) return;
    const message = parse(data);
    if (message === undefined) return;
    onMessage(message);
  });
  useEffect(() => {
    if (name === null) return undefined;
    const opened = new BroadcastChannel(name);
    channel.current = opened;
    opened.addEventListener('message', (event) => {
      receive(event.data);
    });
    return () => {
      opened.close();
      channel.current = null;
    };
  }, [name]);
  return useCallback((message: T) => {
    channel.current?.postMessage(message);
  }, []);
};
