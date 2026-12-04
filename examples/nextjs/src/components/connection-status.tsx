'use client';

import { useOnline } from '@k8ordo/effects';

import { connection } from '../messages/effects';

export function ConnectionStatus() {
  return <p data-testid="connection">{connection(useOnline())}</p>;
}
