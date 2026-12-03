'use client';

import type { MouseEvent, SyntheticEvent } from 'react';

import { useControllableState } from '../../hooks/controllable-state';

export const useDetailsState = ({
  isOpen,
  defaultOpen,
  onChange,
}: {
  isOpen: boolean | undefined;
  defaultOpen: boolean;
  onChange: ((isOpen: boolean) => void) | undefined;
}) => {
  const [open, setOpen] = useControllableState({
    value: isOpen,
    defaultValue: defaultOpen,
    onChange,
  });

  return {
    detailsProps: {
      open,
      onToggle: (event: SyntheticEvent<HTMLDetailsElement>) => {
        const next = event.currentTarget.open;
        if (next !== open) {
          setOpen(next);
        }
      },
    },
    // ブラウザに開け閉めさせると、親が isOpen を変えなくても開いてしまう
    summaryOnClick:
      isOpen === undefined
        ? undefined
        : (event: MouseEvent<HTMLElement>) => {
            event.preventDefault();
            setOpen(!open);
          },
  };
};
