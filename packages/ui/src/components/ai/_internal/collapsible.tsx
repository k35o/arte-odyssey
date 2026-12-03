'use client';

import { clsx } from 'clsx';
import type { FC, ReactNode } from 'react';

import { useDetailsState } from '../../_internal/details-state';
import { ChevronIcon } from '../../icons/chevron';

import focusRing from '../../_internal/focus-ring.module.css';
import styles from './collapsible.module.css';

type Props = {
  icon?: ReactNode;
  label: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onChange?: (isOpen: boolean) => void;
  footer?: ReactNode;
  triggerId?: string;
  children: ReactNode;
};

export const Collapsible: FC<Props> = ({
  icon,
  label,
  isOpen,
  defaultOpen = false,
  onChange,
  footer,
  triggerId,
  children,
}) => {
  const { detailsProps, summaryOnClick } = useDetailsState({
    isOpen,
    defaultOpen,
    onChange,
  });

  return (
    <div className={styles.root}>
      <details {...detailsProps}>
        <summary
          className={clsx(styles.trigger, focusRing.ringNoBorder)}
          id={triggerId}
          onClick={summaryOnClick}
        >
          {icon !== undefined && <span className={styles.icon}>{icon}</span>}
          <span className={styles.label}>{label}</span>
          <span className={styles.chevron}>
            <ChevronIcon direction="down" size="sm" />
          </span>
        </summary>
        <div className={styles.panel}>{children}</div>
      </details>
      {footer !== undefined && <div className={styles.footer}>{footer}</div>}
    </div>
  );
};
