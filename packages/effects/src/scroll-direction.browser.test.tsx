import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vite-plus/test';
import { render, renderHook } from 'vitest-browser-react';

import { useScrollDirection } from './scroll-direction';
import { Boundary } from './test-support';

let spacer: HTMLElement;

beforeEach(() => {
  spacer = document.createElement('div');
  spacer.style.height = '10000px';
  document.body.append(spacer);
});

afterEach(() => {
  spacer.remove();
  window.scrollTo(0, 0);
});

const scrollTo = async (y: number): Promise<void> => {
  const scrolled = Promise.withResolvers<undefined>();
  window.addEventListener(
    'scroll',
    () => {
      scrolled.resolve(undefined);
    },
    { once: true },
  );
  window.scrollTo(0, y);
  await scrolled.promise;
};

describe('useScrollDirection', () => {
  it('is null until the page moves, then follows which way it last moved', async () => {
    const { result } = await renderHook(() => useScrollDirection());
    expect(result.current).toBeNull();

    await scrollTo(400);
    await expect.poll(() => result.current).toBe('down');

    await scrollTo(200);
    await expect.poll(() => result.current).toBe('up');
  });

  it('leaves the direction as it was while scrolling down within the threshold', async () => {
    await renderHook(() => useScrollDirection({ threshold: 100 }));

    await scrollTo(60);
    const reader = await renderHook(() =>
      useScrollDirection({ threshold: 100 }),
    );

    expect(reader.result.current).toBeNull();
    await scrollTo(300);
    await expect.poll(() => reader.result.current).toBe('down');
  });

  it('turns up on any scroll back up, within the threshold too', async () => {
    const { result } = await renderHook(() =>
      useScrollDirection({ threshold: 100 }),
    );
    await scrollTo(300);
    await expect.poll(() => result.current).toBe('down');

    await scrollTo(50);

    await expect.poll(() => result.current).toBe('up');
  });

  it('gives a component mounted later the direction an earlier one already reads', async () => {
    const first = await renderHook(() => useScrollDirection({ threshold: 50 }));
    await scrollTo(500);
    await expect.poll(() => first.result.current).toBe('down');

    const second = await renderHook(() =>
      useScrollDirection({ threshold: 50 }),
    );

    expect(second.result.current).toBe('down');
  });

  it('refuses a negative threshold by name', async () => {
    const Probe = () => <p>{useScrollDirection({ threshold: -1 })}</p>;

    const screen = await render(
      <Boundary>
        <Probe />
      </Boundary>,
    );

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent(
        'useScrollDirection: threshold must be a non-negative number of pixels, got -1',
      );
  });

  it('is null on the server', () => {
    const Probe = () => <p>{String(useScrollDirection())}</p>;

    expect(renderToString(<Probe />)).toBe('<p>null</p>');
  });
});
