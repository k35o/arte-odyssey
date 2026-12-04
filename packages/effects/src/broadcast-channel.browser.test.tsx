import {
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
} from 'vite-plus/test';
import { renderHook } from 'vitest-browser-react';

import { useBroadcastChannel } from './broadcast-channel';

type Beat = { readonly type: 'beat'; readonly at: number };

const parseBeat = (data: unknown): Beat | undefined => {
  if (typeof data !== 'object' || data === null) return undefined;
  if (!('type' in data) || data.type !== 'beat') return undefined;
  if (!('at' in data) || typeof data.at !== 'number') return undefined;
  return { type: 'beat', at: data.at };
};

let name: string;

beforeEach(() => {
  name = `beats-${crypto.randomUUID()}`;
});

// 同じ名前のチャンネルをもう 1 つ開くと、別のタブと同じに届く
const anotherTab = (): {
  readonly post: (data: unknown) => void;
  readonly received: unknown[];
} => {
  const channel = new BroadcastChannel(name);
  const received: unknown[] = [];
  channel.addEventListener('message', (event) => {
    received.push(event.data);
  });
  onTestFinished(() => {
    channel.close();
  });
  return {
    post: (data) => {
      channel.postMessage(data);
    },
    received,
  };
};

describe('useBroadcastChannel', () => {
  it('hands what another tab sends to onMessage once parse accepts it, and drops the rest', async () => {
    const received: Beat[] = [];
    await renderHook(() =>
      useBroadcastChannel(name, {
        parse: parseBeat,
        onMessage: (beat) => {
          received.push(beat);
        },
      }),
    );
    const tab = anotherTab();

    tab.post({ type: 'beat', at: 'soon' });
    tab.post({ type: 'beat', at: 1 });

    await expect.poll(() => received).toStrictEqual([{ type: 'beat', at: 1 }]);
  });

  it('posts to the other tabs and never back to itself', async () => {
    const received: Beat[] = [];
    const { result } = await renderHook(() =>
      useBroadcastChannel(name, {
        parse: parseBeat,
        onMessage: (beat) => {
          received.push(beat);
        },
      }),
    );
    const tab = anotherTab();

    result.current({ type: 'beat', at: 2 });
    await expect
      .poll(() => tab.received)
      .toStrictEqual([{ type: 'beat', at: 2 }]);
    tab.post({ type: 'beat', at: 3 });

    await expect.poll(() => received).toStrictEqual([{ type: 'beat', at: 3 }]);
  });

  it('joins nothing for a null name, and its post sends nothing', async () => {
    const received: Beat[] = [];
    const { result } = await renderHook(() =>
      useBroadcastChannel<Beat>(null, {
        parse: parseBeat,
        onMessage: (beat) => {
          received.push(beat);
        },
      }),
    );
    const witness = await renderHook(() =>
      useBroadcastChannel(name, { parse: parseBeat }),
    );
    const tab = anotherTab();

    result.current({ type: 'beat', at: 4 });
    tab.post({ type: 'beat', at: 5 });
    witness.result.current({ type: 'beat', at: 6 });

    await expect
      .poll(() => tab.received)
      .toStrictEqual([{ type: 'beat', at: 6 }]);
    expect(received).toStrictEqual([]);
  });

  it('leaves the channel when the component unmounts', async () => {
    const received: Beat[] = [];
    const { unmount } = await renderHook(() =>
      useBroadcastChannel(name, {
        parse: parseBeat,
        onMessage: (beat) => {
          received.push(beat);
        },
      }),
    );
    const witnessed: Beat[] = [];
    await renderHook(() =>
      useBroadcastChannel(name, {
        parse: parseBeat,
        onMessage: (beat) => {
          witnessed.push(beat);
        },
      }),
    );
    const tab = anotherTab();

    await unmount();
    tab.post({ type: 'beat', at: 7 });

    await expect.poll(() => witnessed).toStrictEqual([{ type: 'beat', at: 7 }]);
    expect(received).toStrictEqual([]);
  });
});
