'use client';

import { env } from '@k8ordo/framework/env';

export function ReadsEnv() {
  return <p>{String(Reflect.get(env, 'DATABASE_URL'))}</p>;
}
