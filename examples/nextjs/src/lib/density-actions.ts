'use server';

import { cookies } from 'next/headers';

import { densityState } from '../state';

export async function compact(): Promise<void> {
  const store = await cookies();
  store.set(
    ...densityState.cookie(
      { density: 'compact' },
      { get: (name) => store.get(name)?.value },
    ),
  );
}
