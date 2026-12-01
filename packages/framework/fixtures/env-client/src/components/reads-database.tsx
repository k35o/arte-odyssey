'use client';

import { databaseUrl } from '../lib/database';

export function ReadsDatabase() {
  return <p>{String(databaseUrl())}</p>;
}
