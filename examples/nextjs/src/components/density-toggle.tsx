'use client';

import type { ValuesOf } from '@k8ordo/field';
import { useAppState } from '@k8ordo/state';
import { Button } from '@k8ordo/ui';

import {
  density as densityLabel,
  toggleDensity,
} from '../messages/preferences';
import { densityState } from '../state';

type Props = {
  initialCookie: ValuesOf<typeof densityState.fields>;
};

export function DensityToggle({ initialCookie }: Props) {
  const [{ density }, update] = useAppState(densityState, { initialCookie });
  return (
    <div className="flex items-center gap-4">
      <p data-testid="density">{densityLabel(density)}</p>
      <Button
        onClick={() => {
          update({
            density: density === 'compact' ? 'comfortable' : 'compact',
          });
        }}
        variant="outline"
      >
        {toggleDensity()}
      </Button>
    </div>
  );
}
