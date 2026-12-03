import type { FC } from 'react';
import { lazy } from 'react';
import { afterEach, beforeEach, expect, it } from 'vite-plus/test';
import { render } from 'vitest-browser-react';

import { defineRoutes } from './define-routes';
import { leftAt, rememberLeftAt } from './left-at';
import { href } from './links';
import { usePendingPathname } from './navigation';
import { Router } from './router';
import { resetRouter } from './testing';

const HomePage: FC = () => <div data-testid="home">home</div>;
const PendingProbe: FC = () => (
  <span data-testid="pending">{usePendingPathname() ?? 'none'}</span>
);

const interceptEverything = (event: NavigateEvent): void => {
  if (event.canIntercept) event.intercept();
};

let home: string;
beforeEach(() => {
  home = location.href;
});
afterEach(async () => {
  navigation.addEventListener('navigate', interceptEverything);
  try {
    await navigation.navigate(home, { history: 'replace' }).finished;
  } finally {
    navigation.removeEventListener('navigate', interceptEverything);
  }
  resetRouter();
});

it('forgets the page a navigation was loading when the router went away before it arrived', async () => {
  let release!: () => void;
  const chunk = new Promise<void>((resolve) => {
    release = resolve;
  });
  const Slow = lazy(async () => {
    await chunk;
    return { default: HomePage };
  });
  const routes = defineRoutes({ '/': HomePage, '/slow': Slow });
  const screen = await render(
    <>
      <PendingProbe />
      <Router routes={routes} />
    </>,
  );
  await navigation.navigate(href('/'), { history: 'replace' }).finished;
  const slow = navigation.navigate(href('/slow'));
  slow.finished?.catch(() => undefined);
  await expect
    .element(screen.getByTestId('pending'))
    .toHaveTextContent('/slow');

  await screen.unmount();
  const after = await render(<PendingProbe />);
  await expect.element(after.getByTestId('pending')).toHaveTextContent('/slow');

  resetRouter();

  await expect.element(after.getByTestId('pending')).toHaveTextContent('none');
  release();
});

it('forgets where each history entry was left, in sessionStorage too', () => {
  rememberLeftAt('an-entry');
  expect(leftAt('an-entry')).toBeDefined();
  expect(sessionStorage.getItem('@k8ordo/router:left-at')).not.toBeNull();

  resetRouter();

  expect(leftAt('an-entry')).toBeUndefined();
  expect(sessionStorage.getItem('@k8ordo/router:left-at')).toBeNull();
});
