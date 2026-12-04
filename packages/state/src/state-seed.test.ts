import type { RequestSeed } from '@k8ordo/contracts';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vite-plus/test';

import { StateSeed } from './state-seed';

// サーバーの StateSeed が描くのは、ブラウザへ props で渡る部品 1 つ。その props が
// ページの HTML とペイロードに書かれるものになる
const crossing = (element: ReturnType<typeof StateSeed>): RequestSeed =>
  (element as ReactElement<RequestSeed>).props;

describe('StateSeed', () => {
  it('hands the page only the cookies a state wrote, never the rest of the request', () => {
    const seed = crossing(
      StateSeed({
        cookies: {
          getAll: () => [
            { name: 'session', value: 'secret' },
            { name: 'k8ordo-state.density', value: '{"density":"compact"}' },
          ],
        },
      }),
    );
    expect(seed.cookies).toStrictEqual({
      'k8ordo-state.density': '{"density":"compact"}',
    });
    expect(seed.search).toBeUndefined();
  });

  it('spells a search object with repeated params as a URL does', () => {
    const seed = crossing(
      StateSeed({ search: { q: 'shoes', tags: ['a', 'b'], page: undefined } }),
    );
    expect(seed.search).toBe('q=shoes&tags=a&tags=b');
    expect(seed.cookies).toBeUndefined();
  });
});
