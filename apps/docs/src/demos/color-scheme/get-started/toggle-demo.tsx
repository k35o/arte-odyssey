'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';
import { Button } from '@k8ordo/ui';

import * as m from '../../../messages';

export function ToggleDemo() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);
  const next = scheme === 'dark' ? 'light' : 'dark';

  return (
    <Button
      color="base"
      onClick={() => {
        update({ preference: next });
      }}
      variant="outline"
    >
      {next === 'dark'
        ? m.colorSchemeGetStarted.tryToDark()
        : m.colorSchemeGetStarted.tryToLight()}
    </Button>
  );
}
