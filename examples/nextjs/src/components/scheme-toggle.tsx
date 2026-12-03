'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';
import { Button } from '@k8ordo/ui';

import { toDark, toLight } from '../messages/nav';

export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);
  return (
    <Button
      onClick={() => {
        update({ preference: scheme === 'dark' ? 'light' : 'dark' });
      }}
      size="sm"
      variant="outline"
    >
      {scheme === 'dark' ? toLight() : toDark()}
    </Button>
  );
}
