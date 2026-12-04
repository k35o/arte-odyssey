import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vite-plus/test';
import { render, renderHook } from 'vitest-browser-react';

import { Boundary } from './test-support';
import { useAnimationFrame, useInterval, useTimeout } from './timers';

beforeEach(() => {
  vi.useFakeTimers({
    toFake: [
      'setTimeout',
      'clearTimeout',
      'setInterval',
      'clearInterval',
      'requestAnimationFrame',
      'cancelAnimationFrame',
      'performance',
    ],
  });
});

afterEach(() => {
  vi.useRealTimers();
});

type Props = { readonly label: string; readonly ms: number | null };

describe('useInterval', () => {
  it('calls the latest render’s callback every ms until ms is null', async () => {
    const calls: string[] = [];
    const Ticker = ({ label, ms }: Props) => {
      useInterval(() => {
        calls.push(label);
      }, ms);
      return null;
    };
    const screen = await render(<Ticker label="a" ms={100} />);

    vi.advanceTimersByTime(250);
    await screen.rerender(<Ticker label="b" ms={100} />);
    vi.advanceTimersByTime(100);
    await screen.rerender(<Ticker label="b" ms={null} />);
    vi.advanceTimersByTime(1000);

    expect(calls).toStrictEqual(['a', 'a', 'b']);
  });

  it('stops when the component unmounts', async () => {
    let calls = 0;
    const { unmount } = await renderHook(() => {
      useInterval(() => {
        calls += 1;
      }, 100);
    });

    await unmount();
    vi.advanceTimersByTime(1000);

    expect(calls).toBe(0);
  });

  it('refuses a negative ms by name', async () => {
    const Probe = () => {
      useInterval(() => undefined, -5);
      return null;
    };

    const screen = await render(
      <Boundary>
        <Probe />
      </Boundary>,
    );

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent(
        'useInterval: ms must be a non-negative number of milliseconds or null, got -5',
      );
  });
});

describe('useTimeout', () => {
  it('calls the latest render’s callback once, ms after mounting', async () => {
    const calls: string[] = [];
    const Alarm = ({ label, ms }: Props) => {
      useTimeout(() => {
        calls.push(label);
      }, ms);
      return null;
    };
    const screen = await render(<Alarm label="a" ms={100} />);

    vi.advanceTimersByTime(60);
    await screen.rerender(<Alarm label="b" ms={100} />);
    vi.advanceTimersByTime(1000);

    expect(calls).toStrictEqual(['b']);
  });

  it('waits ms again from a restart', async () => {
    let fired = 0;
    const { result, act } = await renderHook(() =>
      useTimeout(() => {
        fired += 1;
      }, 100),
    );

    vi.advanceTimersByTime(80);
    await act(() => {
      result.current();
    });
    vi.advanceTimersByTime(80);
    expect(fired).toBe(0);
    vi.advanceTimersByTime(20);

    expect(fired).toBe(1);
  });

  it('never fires when ms is null or the component unmounts first', async () => {
    let fired = 0;
    await renderHook(() =>
      useTimeout(() => {
        fired += 1;
      }, null),
    );
    const { unmount } = await renderHook(() =>
      useTimeout(() => {
        fired += 1;
      }, 100),
    );

    await unmount();
    vi.advanceTimersByTime(1000);

    expect(fired).toBe(0);
  });
});

describe('useAnimationFrame', () => {
  it('calls the latest render’s callback once a frame until running is false', async () => {
    const calls: string[] = [];
    const Frames = ({
      label,
      running,
    }: {
      readonly label: string;
      readonly running: boolean;
    }) => {
      useAnimationFrame(() => {
        calls.push(label);
      }, running);
      return null;
    };
    const screen = await render(<Frames label="a" running />);

    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();
    await screen.rerender(<Frames label="b" running />);
    vi.advanceTimersToNextFrame();
    await screen.rerender(<Frames label="b" running={false} />);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();

    expect(calls).toStrictEqual(['a', 'a', 'b']);
  });

  it('hands the callback each frame’s timestamp', async () => {
    const times: number[] = [];
    await renderHook(() => {
      useAnimationFrame((time) => {
        times.push(time);
      });
    });

    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();

    expect(times).toStrictEqual([16, 32]);
  });

  it('stops when the component unmounts', async () => {
    let calls = 0;
    const { unmount } = await renderHook(() => {
      useAnimationFrame(() => {
        calls += 1;
      });
    });

    await unmount();
    vi.advanceTimersToNextFrame();

    expect(calls).toBe(0);
  });
});
