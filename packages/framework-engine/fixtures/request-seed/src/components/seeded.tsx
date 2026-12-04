'use client';

import { RequestSeedContext } from '@k8ordo/contracts';
import { use } from 'react';

export function Seeded() {
  const seed = use(RequestSeedContext);
  const cookies = Object.entries(seed?.cookies ?? {})
    .map(([name, value]) => `${name}=${value}`)
    .join(' ');
  return (
    <>
      <p id="search">{seed?.search ?? 'no search'}</p>
      <p id="cookies">{cookies === '' ? 'no cookies' : cookies}</p>
    </>
  );
}
