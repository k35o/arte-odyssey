import { expectTypeOf, it } from 'vite-plus/test';

import { locales } from './i18n';

it('takes undefined for chosen under exactOptionalPropertyTypes', () => {
  expectTypeOf(locales.negotiateRequest).toBeCallableWith(
    { headers: new Headers() },
    { chosen: undefined },
  );
});
