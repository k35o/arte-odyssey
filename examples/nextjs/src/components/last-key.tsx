'use client';

import { useWindowEvent } from '@k8ordo/external';
import { useState } from 'react';

import { lastKey, noKey } from '../messages/external';

export function LastKey() {
  const [key, setKey] = useState<string | null>(null);
  useWindowEvent('keydown', (event) => {
    setKey(event.key);
  });
  return <p data-testid="last-key">{key === null ? noKey() : lastKey(key)}</p>;
}
