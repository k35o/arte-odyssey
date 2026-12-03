import { describe, expect, it } from 'vite-plus/test';

import { normalizePathname } from './pathname';

describe('normalizePathname', () => {
  it('drops every trailing slash, and keeps the root', () => {
    expect(normalizePathname('/products/')).toBe('/products');
    expect(normalizePathname('/products///')).toBe('/products');
    expect(normalizePathname('/products')).toBe('/products');
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname('///')).toBe('/');
  });
});
