'use client';

import { useResource } from '@k8ordo/effects';

import { greeting } from '../lib/greeting';

export function Greeting({ name }: { readonly name: string }) {
  return <p data-testid="greeting">{useResource(greeting, name)}</p>;
}
