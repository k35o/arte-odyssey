'use client';

import type { FC, HTMLAttributes, Ref } from 'react';

import { useControllableState } from '../../../hooks';
import { getMessages } from '../../../i18n/current';
import { Button } from '../../buttons/button';
import { ChevronLeftIcon } from '../../icons/chevron-left';
import { ChevronRightIcon } from '../../icons/chevron-right';

import styles from './pagination.module.css';

type Props = {
  totalPages: number;
  /** The page shown, from 1 (controlled). */
  value?: number;
  /** The page shown first, from 1 (uncontrolled). */
  defaultValue?: number;
  onChange?: (page: number) => void;
  disabled?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  label?: string;
  ref?: Ref<HTMLElement>;
} & Omit<
  HTMLAttributes<HTMLElement>,
  | 'className'
  | 'style'
  | 'onChange'
  | 'children'
  | 'aria-label'
  | 'defaultValue'
>;

export const Pagination: FC<Props> = ({
  totalPages,
  value,
  defaultValue,
  onChange,
  disabled = false,
  prevLabel,
  nextLabel,
  label,
  ref,
  ...rest
}) => {
  const messages = getMessages();
  const [currentPage, setCurrentPage] = useControllableState({
    value,
    defaultValue: defaultValue ?? 1,
    onChange,
  });
  const safeTotal = Math.max(1, totalPages);
  const safeCurrent = Math.min(Math.max(1, currentPage), safeTotal);
  const isFirst = safeCurrent <= 1;
  const isLast = safeCurrent >= safeTotal;

  return (
    <nav {...rest} aria-label={label ?? messages.paginationLabel} ref={ref}>
      <div className={styles.row}>
        <Button
          color="base"
          disabled={disabled || isFirst}
          onClick={() => {
            setCurrentPage(safeCurrent - 1);
          }}
          size="sm"
          startIcon={
            <span className={styles.chevron}>
              <ChevronLeftIcon size="sm" />
            </span>
          }
          variant="skeleton"
        >
          {prevLabel ?? messages.paginationPrevious}
        </Button>
        <p aria-live="polite" className={styles.status}>
          <span className={styles.current}>{safeCurrent}</span>
          <span className={styles.slash}>/</span>
          <span>{safeTotal}</span>
        </p>
        <Button
          color="base"
          disabled={disabled || isLast}
          endIcon={
            <span className={styles.chevron}>
              <ChevronRightIcon size="sm" />
            </span>
          }
          onClick={() => {
            setCurrentPage(safeCurrent + 1);
          }}
          size="sm"
          variant="skeleton"
        >
          {nextLabel ?? messages.paginationNext}
        </Button>
      </div>
    </nav>
  );
};
