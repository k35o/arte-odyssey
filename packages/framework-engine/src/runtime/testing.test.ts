import { envSourcesSlot, hydratingPathnameSlot } from '@k8ordo/contracts';
import { describe, expect, it } from 'vite-plus/test';

import { hydrateAs, whenHydrated } from './hydrating-pathname';
import { resetFramework } from './testing';

describe('resetFramework', () => {
  it('hands the URL back to the messages a hydration left reading another pathname', async () => {
    hydrateAs('/ja/posts/!fallback');

    resetFramework();

    expect(hydratingPathnameSlot.get()).toBeUndefined();
    await expect(whenHydrated()).resolves.toBeUndefined();
  });

  it('forgets the environment a dev server or a static build handed the handler', () => {
    envSourcesSlot<Map<string, unknown>>().set(
      new Map([['/app', { DATABASE_URL: 'postgres://' }]]),
    );

    resetFramework();

    expect(envSourcesSlot().get()).toBeUndefined();
  });
});
