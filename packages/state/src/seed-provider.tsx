'use client';

import { RequestSeedContext } from '@k8ordo/contracts';
import type { RequestSeed } from '@k8ordo/contracts';
import { use, useMemo } from 'react';
import type { ReactNode } from 'react';

// StateSeed はサーバーでリクエストを種の形に切り出し、ブラウザへはこの部品の
// props で渡す。外側の種に重ねるので、レイアウトの cookies とページの search を
// 別々の StateSeed で渡せる
export const SeedProvider = ({
  search,
  cookies,
  children,
}: RequestSeed & { readonly children?: ReactNode }): ReactNode => {
  const outer = use(RequestSeedContext);
  const seededSearch = search ?? outer?.search;
  const seededCookies = cookies ?? outer?.cookies;
  const seed = useMemo(
    (): RequestSeed => ({ search: seededSearch, cookies: seededCookies }),
    [seededSearch, seededCookies],
  );
  return <RequestSeedContext value={seed}>{children}</RequestSeedContext>;
};
