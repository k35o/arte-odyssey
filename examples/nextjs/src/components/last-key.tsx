'use client';

import { useWindowEvent } from '@k8ordo/effects';
import { useState } from 'react';

import { lastKey, noKey } from '../messages/effects';

export function LastKey() {
  const [key, setKey] = useState<string | null>(null);
  useWindowEvent('keydown', (event) => {
    setKey(event.key);
  });
  return <p data-testid="last-key">{key === null ? noKey() : lastKey(key)}</p>;
}
