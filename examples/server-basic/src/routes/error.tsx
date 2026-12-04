'use client';

import type { ErrorProps } from '@k8ordo/framework';

// 下のページが throw したとき、layout の内側でこれが描画される
export default function RouteError({ error, reset }: ErrorProps) {
  return (
    <section data-testid="route-error">
      <p>
        something went wrong:{' '}
        {error instanceof Error ? error.message : 'unknown'}
      </p>
      <button onClick={reset} type="button">
        retry
      </button>
    </section>
  );
}
