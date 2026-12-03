'use client';

import type { FC, PropsWithChildren } from 'react';

import { useAccordionItem } from './context';

import styles from './accordion-panel.module.css';

export const AccordionPanel: FC<PropsWithChildren> = ({ children }) => {
  const { id } = useAccordionItem();

  return (
    <section aria-labelledby={`${id}-button`} className={styles.root}>
      {children}
    </section>
  );
};
