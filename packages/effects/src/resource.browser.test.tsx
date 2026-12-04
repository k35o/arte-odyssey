import { startTransition, Suspense, useDeferredValue } from 'react';
import {
  afterEach,
  describe,
  expect,
  it,
  onTestFinished,
} from 'vite-plus/test';
import { render } from 'vitest-browser-react';

import { defineResource, resetResources } from './resource';
import type { Resource, ResourceKey } from './resource';
import { Boundary, serverThenHydrate } from './test-support';
import { useResource } from './use-resource';

afterEach(() => {
  resetResources();
});

const Read = <K extends ResourceKey>({
  resource,
  at,
}: {
  readonly resource: Resource<K, string>;
  readonly at: K;
}) => <p>{useResource(resource, at)}</p>;

const controlledLoads = <K,>(): {
  readonly load: (key: K) => Promise<string>;
  readonly keys: K[];
  readonly settle: (value: string) => void;
  readonly fail: (error: Error) => void;
} => {
  const keys: K[] = [];
  const pending: Array<PromiseWithResolvers<string>> = [];
  return {
    load: (key) => {
      keys.push(key);
      const next = Promise.withResolvers<string>();
      pending.push(next);
      return next.promise;
    },
    keys,
    settle: (value) => {
      pending.shift()?.resolve(value);
    },
    fail: (error) => {
      pending.shift()?.reject(error);
    },
  };
};

const textHistory = (container: HTMLElement): string[] => {
  const history: string[] = [];
  const observer = new MutationObserver(() => {
    history.push(container.textContent);
  });
  observer.observe(container, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  onTestFinished(() => {
    observer.disconnect();
  });
  return history;
};

// MutationObserver の知らせはコミットの直後のマイクロタスクで届き、passive effect より先に走る
const committed = async (
  container: HTMLElement,
  text: string,
): Promise<void> => {
  const shown = Promise.withResolvers<undefined>();
  const observer = new MutationObserver(() => {
    if (container.textContent !== text) return;
    observer.disconnect();
    shown.resolve(undefined);
  });
  observer.observe(container, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  await shown.promise;
};

const aWhile = async (): Promise<void> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 50);
  });
};

describe('useResource', () => {
  it('suspends until the value arrives, loading a key once for every reader', async () => {
    const loads = controlledLoads<string>();
    const greeting = defineResource({ load: loads.load });

    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="ada" resource={greeting} />
        <Read at="ada" resource={greeting} />
      </Suspense>,
    );
    await expect.element(screen.getByText('loading')).toBeInTheDocument();
    loads.settle('hello, ada');

    await expect
      .poll(() => screen.container.textContent)
      .toBe('hello, adahello, ada');
    expect(loads.keys).toStrictEqual(['ada']);
  });

  it('reads one entry for keys that write the same JSON', async () => {
    const loads = controlledLoads<{ code: string; lang: string }>();
    const highlighted = defineResource({ load: loads.load });

    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at={{ code: 'x', lang: 'ts' }} resource={highlighted} />
        <Read at={{ code: 'x', lang: 'ts' }} resource={highlighted} />
      </Suspense>,
    );
    loads.settle('<x>');

    await expect.poll(() => screen.container.textContent).toBe('<x><x>');
    expect(loads.keys).toStrictEqual([{ code: 'x', lang: 'ts' }]);
  });

  it('leaves the fallback in the server’s HTML and loads in the browser alone', async () => {
    const loads = controlledLoads<string>();
    const greeting = defineResource({ load: loads.load });
    const page = (
      <Suspense fallback={<p>loading</p>}>
        <Read at="ada" resource={greeting} />
      </Suspense>
    );

    const { html, container } = serverThenHydrate(page);

    expect(html).toContain('<p>loading</p>');
    expect(loads.keys).toStrictEqual([]);
    await expect.poll(() => loads.keys).toStrictEqual(['ada']);
    loads.settle('hello, ada');
    await expect.poll(() => container.textContent).toBe('hello, ada');
  });

  it('keeps the current value on screen while refresh loads inside a transition', async () => {
    const loads = controlledLoads<string>();
    const counter = defineResource({ load: loads.load });
    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="visits" resource={counter} />
      </Suspense>,
    );
    loads.settle('1');
    await expect.element(screen.getByText('1')).toBeInTheDocument();

    const shown = textHistory(screen.container);

    startTransition(() => {
      counter.refresh('visits');
    });
    await aWhile();
    loads.settle('2');

    await expect.element(screen.getByText('2')).toBeInTheDocument();
    expect(shown).toStrictEqual(['2']);
  });

  it('keeps the current value on screen when a transition refreshes it the moment it shows', async () => {
    const loads = controlledLoads<string>();
    const counter = defineResource({ load: loads.load });
    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="visits" resource={counter} />
      </Suspense>,
    );
    const first = committed(screen.container, '1');
    loads.settle('1');
    await first;
    const shown = textHistory(screen.container);

    startTransition(() => {
      counter.refresh('visits');
    });
    await aWhile();
    loads.settle('2');

    await expect.element(screen.getByText('2')).toBeInTheDocument();
    expect(shown).toStrictEqual(['2']);
  });

  it('shows the fallback while refresh loads outside a transition', async () => {
    const loads = controlledLoads<string>();
    const counter = defineResource({ load: loads.load });
    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="visits" resource={counter} />
      </Suspense>,
    );
    loads.settle('1');
    await expect.element(screen.getByText('1')).toBeInTheDocument();

    counter.refresh('visits');

    await expect.element(screen.getByText('loading')).toBeVisible();
    await expect.element(screen.getByText('1')).not.toBeVisible();
    loads.settle('2');
    await expect.element(screen.getByText('2')).toBeVisible();
  });

  it('keeps the current value on screen while a deferred key loads', async () => {
    const loads = controlledLoads<string>();
    const greeting = defineResource({ load: loads.load });
    const Greeting = ({ name }: { readonly name: string }) => (
      <Read at={useDeferredValue(name)} resource={greeting} />
    );
    const screen = await render(
      <Suspense fallback={<p>loading</p>}>
        <Greeting name="ada" />
      </Suspense>,
    );
    loads.settle('hello, ada');
    await expect.element(screen.getByText('hello, ada')).toBeInTheDocument();

    const shown = textHistory(screen.container);

    await screen.rerender(
      <Suspense fallback={<p>loading</p>}>
        <Greeting name="grace" />
      </Suspense>,
    );
    await expect.poll(() => loads.keys).toStrictEqual(['ada', 'grace']);
    await aWhile();
    loads.settle('hello, grace');

    await expect.element(screen.getByText('hello, grace')).toBeInTheDocument();
    expect(shown).toStrictEqual(['hello, grace']);
  });

  it('throws a rejected load to the nearest error boundary', async () => {
    const loads = controlledLoads<string>();
    const greeting = defineResource({ load: loads.load });

    const screen = await render(
      <Boundary>
        <Suspense fallback={<p>loading</p>}>
          <Read at="ada" resource={greeting} />
        </Suspense>
      </Boundary>,
    );
    loads.fail(new Error('no greeting for ada'));

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent('no greeting for ada');
  });
});

describe('resetResources', () => {
  it('makes the next read of a key load it again', async () => {
    const loads = controlledLoads<string>();
    const greeting = defineResource({ load: loads.load });
    const first = await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="ada" resource={greeting} />
      </Suspense>,
    );
    loads.settle('hello, ada');
    await expect.element(first.getByText('hello, ada')).toBeInTheDocument();
    await first.unmount();

    resetResources();
    await render(
      <Suspense fallback={<p>loading</p>}>
        <Read at="ada" resource={greeting} />
      </Suspense>,
    );

    expect(loads.keys).toStrictEqual(['ada', 'ada']);
  });
});
