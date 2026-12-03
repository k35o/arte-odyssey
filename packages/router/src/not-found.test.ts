import { NOT_FOUND_BRAND } from '@k8ordo/contracts';
import { describe, expect, it } from 'vite-plus/test';

import { isNotFound, notFound } from './not-found';

describe('notFound', () => {
  it('throws what isNotFound recognises', () => {
    let thrown: unknown;
    try {
      notFound();
    } catch (error) {
      thrown = error;
    }
    expect(isNotFound(thrown)).toBe(true);
  });

  it('is recognised by its brand, so a second copy of the package agrees', () => {
    const fromAnotherCopy = Object.assign(new Error('not found'), {
      [NOT_FOUND_BRAND]: true,
    });
    expect(isNotFound(fromAnotherCopy)).toBe(true);
  });

  it.each([new Error('not found'), 'not found', null, undefined])(
    'does not mistake %s for it',
    (value) => {
      expect(isNotFound(value)).toBe(false);
    },
  );
});
