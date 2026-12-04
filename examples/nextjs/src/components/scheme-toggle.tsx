'use client';

import { useColorScheme } from '@k8ordo/color-scheme';
import { Button } from '@k8ordo/ui';

import { toDark, toLight } from '../messages/nav';

export function SchemeToggle() {
  const [{ scheme }, update] = useColorScheme();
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
