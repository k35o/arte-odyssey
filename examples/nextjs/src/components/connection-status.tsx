'use client';

import { useOnline } from '@k8ordo/external';

import { connection } from '../messages/external';

export function ConnectionStatus() {
  return <p data-testid="connection">{connection(useOnline())}</p>;
}
