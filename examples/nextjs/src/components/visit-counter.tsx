'use client';

import { useAppState } from '@k8ordo/state';
import { Button } from '@k8ordo/ui';

import { count as countLabel, visits } from '../messages/preferences';
import { visitsState } from '../state';

export function VisitCounter() {
  const [{ count }, update] = useAppState(visitsState);
  return (
    <div className="flex items-center gap-4">
      <p data-testid="visits">{visits(count)}</p>
      <Button
        onClick={() => {
          update({ count: count + 1 });
        }}
        variant="outline"
      >
        {countLabel()}
      </Button>
    </div>
  );
}
