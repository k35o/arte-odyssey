import { afterEach, describe, expect, it } from 'vite-plus/test';
import { renderHook } from 'vitest-browser-react';

import { useOnline } from './online';
import { serverThenHydrate } from './test-support';

// テストのブラウザの回線は切れないので、navigator.onLine とイベントを差し替える
const goOnline = (online: boolean): void => {
  Object.defineProperty(navigator, 'onLine', {
    configurable: true,
    get: () => online,
  });
  window.dispatchEvent(new Event(online ? 'online' : 'offline'));
};

afterEach(() => {
  Reflect.deleteProperty(navigator, 'onLine');
});

describe('useOnline', () => {
  it('follows the browser going offline and back online', async () => {
    const { result } = await renderHook(() => useOnline());
    expect(result.current).toBe(true);

    goOnline(false);
    await expect.poll(() => result.current).toBe(false);

    goOnline(true);
    await expect.poll(() => result.current).toBe(true);
  });

  it('renders online on the server and turns offline straight after hydrating, without a mismatch', async () => {
    goOnline(false);
    const Status = () => <p>{String(useOnline())}</p>;

    const { html, container, recoverableErrors } = serverThenHydrate(
      <Status />,
    );

    expect(html).toBe('<p>true</p>');
    await expect.poll(() => container.textContent).toBe('false');
    expect(recoverableErrors).toStrictEqual([]);
  });
});
