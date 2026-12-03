'use client';

import { useId } from 'react';
import type { FC, PropsWithChildren } from 'react';

import { useDetailsState } from '../../_internal/details-state';
import { AccordionItemContext } from './context';

import styles from './accordion-item.module.css';

export const AccordionItem: FC<
  PropsWithChildren<{
    isOpen?: boolean;
    defaultOpen?: boolean;
    onChange?: (isOpen: boolean) => void;
  }>
> = ({ children, isOpen, defaultOpen = false, onChange }) => {
  const id = useId();
  const { detailsProps, summaryOnClick } = useDetailsState({
    isOpen,
    defaultOpen,
    onChange,
  });

  return (
    <AccordionItemContext value={{ id, summaryOnClick }}>
      <details className={styles.root} {...detailsProps}>
        {children}
      </details>
    </AccordionItemContext>
  );
};
