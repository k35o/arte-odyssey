import { useAppState } from '@k8ordo/state';
import { expectTypeOf, it } from 'vite-plus/test';

import { locales } from './i18n';
import { listState } from './lib/list-state';
import { prefsState } from './lib/prefs-state';

it('takes undefined for initialUrl, initialCookie and chosen under exactOptionalPropertyTypes', () => {
  expectTypeOf(useAppState<typeof listState>).toBeCallableWith(listState, {
    initialUrl: undefined,
  });
  expectTypeOf(useAppState<typeof prefsState>).toBeCallableWith(prefsState, {
    initialCookie: undefined,
  });
  expectTypeOf(locales.negotiateRequest).toBeCallableWith(
    { headers: new Headers() },
    { chosen: undefined },
  );
});
