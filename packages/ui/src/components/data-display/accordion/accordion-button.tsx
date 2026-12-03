'use client';

import { clsx } from 'clsx';
import type { FC, PropsWithChildren } from 'react';

import { ChevronIcon } from '../../icons/chevron';
import { useAccordionItem } from './context';

import focusRing from '../../_internal/focus-ring.module.css';
import styles from './accordion-button.module.css';

export const AccordionButton: FC<
  PropsWithChildren<{
    /** The heading element drawn inside the `<summary>`, as in `Heading`. */
    level: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  }>
> = ({ level: HeadingTag, children }) => {
  const { id, summaryOnClick } = useAccordionItem();

  return (
    <summary
      className={clsx(styles.root, focusRing.ringNoBorder)}
      id={`${id}-button`}
      onClick={summaryOnClick}
    >
      <HeadingTag>{children}</HeadingTag>
      <span className={styles.chevron}>
        <ChevronIcon direction="down" />
      </span>
    </summary>
  );
};
