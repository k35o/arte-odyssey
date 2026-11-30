'use client';

import { useAppState } from '@k8ordo/state';

import { densityState } from '../lib/density-state';

// <html> の data-density は押したときに書く。値を追う effect にすると、hydrate の
// 描画は既定値で描くので、密度のスクリプトが書いた compact を一度消してしまう
export function DensityToggle() {
  const [{ density }, update] = useAppState(densityState);
  return (
    <button
      data-testid="density"
      onClick={() => {
        const next = density === 'compact' ? 'comfortable' : 'compact';
        update({ density: next });
        document.documentElement.dataset.density = next;
      }}
      type="button"
    >
      density: {density}
    </button>
  );
}
