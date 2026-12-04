import { describe, expect, it } from 'vite-plus/test';

import { stateCookies } from './request-seed';

describe('stateCookies', () => {
  it('keeps only the cookies a state wrote, so no other cookie reaches the page', () => {
    expect(
      stateCookies(
        new Map([
          ['session', 'secret'],
          ['k8ordo-state.density', '{"density":"compact"}'],
          ['k8ordo-state:local', 'a localStorage key spelling, not a cookie'],
        ]),
      ),
    ).toStrictEqual({ 'k8ordo-state.density': '{"density":"compact"}' });
  });
});
