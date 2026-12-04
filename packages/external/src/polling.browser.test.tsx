import { describe, expect, it, onTestFinished, vi } from 'vite-plus/test';
import { render, renderHook } from 'vitest-browser-react';

import { usePolling } from './polling';
import { Boundary } from './test-support';

describe('usePolling', () => {
  it('polls at once, then after each delay it resolves to, until it resolves to null', async () => {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const delays = (function* schedule(): Generator<number, null> {
      yield 50;
      yield 200;
      return null;
    })();
    const polled: string[] = [];
    await renderHook(() => {
      usePolling('thread-1', async (key) => {
        polled.push(key);
        return delays.next().value;
      });
    });

    await vi.advanceTimersByTimeAsync(0);
    expect(polled).toStrictEqual(['thread-1']);
    await vi.advanceTimersByTimeAsync(50);
    expect(polled).toStrictEqual(['thread-1', 'thread-1']);
    await vi.advanceTimersByTimeAsync(199);
    expect(polled).toStrictEqual(['thread-1', 'thread-1']);
    await vi.advanceTimersByTimeAsync(1);
    expect(polled).toStrictEqual(['thread-1', 'thread-1', 'thread-1']);
    await vi.advanceTimersByTimeAsync(10_000);

    expect(polled).toStrictEqual(['thread-1', 'thread-1', 'thread-1']);
  });

  it('aborts the poll in flight and starts again for a new key', async () => {
    const calls: Array<{ key: string; signal: AbortSignal }> = [];
    const Poller = ({ thread }: { readonly thread: string }) => {
      usePolling(thread, async (key, signal) => {
        calls.push({ key, signal });
        return new Promise<null>(() => undefined);
      });
      return null;
    };
    const screen = await render(<Poller thread="a" />);

    await screen.rerender(<Poller thread="b" />);

    expect(
      calls.map(({ key, signal }) => ({ key, aborted: signal.aborted })),
    ).toStrictEqual([
      { key: 'a', aborted: true },
      { key: 'b', aborted: false },
    ]);
  });

  it('polls nothing for a null key', async () => {
    let polled = 0;
    await renderHook(() => {
      usePolling(null, async () => {
        polled += 1;
        return null;
      });
    });

    expect(polled).toBe(0);
  });

  it('throws a rejected poll to the nearest error boundary', async () => {
    const Poller = () => {
      usePolling('thread-1', async () => {
        throw new Error('the thread is gone');
      });
      return <p>polling</p>;
    };

    const screen = await render(
      <Boundary>
        <Poller />
      </Boundary>,
    );

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent('the thread is gone');
  });

  it('refuses a delay that is not a non-negative number by name', async () => {
    const Poller = () => {
      usePolling('thread-1', async () => -1);
      return <p>polling</p>;
    };

    const screen = await render(
      <Boundary>
        <Poller />
      </Boundary>,
    );

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent(
        'usePolling: poll must resolve to a non-negative number of milliseconds or null, got -1',
      );
  });
});
