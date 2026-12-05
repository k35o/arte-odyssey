'use client';

import { clsx } from 'clsx';
import { useLayoutEffect, useMemo, useRef } from 'react';
import type { FC, Ref, SelectHTMLAttributes } from 'react';
import { useFormStatus } from 'react-dom';

import type { Option } from '../../../types/variables';
import { useChangeAction } from '../../_internal/change-action';
import { ignoreSelectKeys } from '../../_internal/ignore-changes';
import { ChevronDownIcon } from '../../icons/chevron-down';
import { chain } from './../../../helpers/chain';
import { mergeRefs } from './../../../helpers/merge-refs';

import focusRing from '../../_internal/focus-ring.module.css';
import styles from './select.module.css';

type Props = {
  invalid?: boolean;
  options: readonly Option[];
  /**
   * 先頭に置く、値が `''` の選択肢の表示名。選べるので、任意の欄は未選択に
   * 戻せる。`required` の欄では、選ぶまで `valueMissing` になる。
   */
  placeholder?: string;
  ref?: Ref<HTMLSelectElement>;
} & Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'className' | 'style' | 'value' | 'defaultValue' | 'onChange' | 'multiple'
> &
  (
    | {
        value: string;
        /**
         * Called in a transition with the option the user chose. The select
         * shows it at once and, until a returned promise settles, sets
         * `aria-busy` and ignores further choosing.
         */
        changeAction: (value: string) => void | Promise<void>;
        defaultValue?: never;
      }
    | {
        defaultValue?: string;
        value?: never;
        /**
         * Called in a transition with the option the user chose. Until a
         * returned promise settles, the select sets `aria-busy` and ignores
         * further choosing.
         */
        changeAction?: (value: string) => void | Promise<void>;
      }
  );

export const Select: FC<Props> = ({
  invalid = false,
  options,
  placeholder,
  disabled = false,
  value,
  defaultValue,
  changeAction,
  onKeyDown,
  ref,
  ...rest
}) => {
  const { pending: formPending } = useFormStatus();
  const shown = useChangeAction({
    value,
    defaultValue: defaultValue ?? '',
    changeAction,
  });
  const pending = formPending || shown.busy;
  const selectRef = useRef<HTMLSelectElement>(null);
  const mergedRef = useMemo(() => mergeRefs(selectRef, ref), [ref]);

  // React は select の defaultValue をマウント時にしか反映しないので、あとから
  // 変わった既定値（送信に失敗した値のエコー）はここで defaultSelected に書く。
  // 送信後の自動リセットはこれより先に走るが、各 option の dirtiness を消すので、
  // 選択は新しい既定値に追従する。選び直したあとの選択は動かさない
  useLayoutEffect(() => {
    const select = selectRef.current;
    if (select === null || defaultValue === undefined) {
      return;
    }
    for (const option of select.options) {
      option.defaultSelected = option.value === defaultValue;
    }
  }, [defaultValue]);

  return (
    <div
      className={clsx(
        styles.root,
        invalid && styles.invalid,
        (disabled || pending) && styles.disabled,
        focusRing.ringWithin,
      )}
    >
      <select
        aria-busy={shown.busy || undefined}
        aria-disabled={pending || undefined}
        aria-invalid={invalid}
        className={clsx(styles.select, pending && styles.pending)}
        {...(value === undefined ? { defaultValue } : { value: shown.value })}
        disabled={disabled}
        onChange={(event) => {
          shown.change(event.target.value);
        }}
        onKeyDown={chain(onKeyDown, pending ? ignoreSelectKeys : undefined)}
        ref={mergedRef}
        {...rest}
      >
        {placeholder === undefined ? null : (
          <option value="">{placeholder}</option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span aria-hidden className={styles.chevron}>
        <ChevronDownIcon size="sm" />
      </span>
    </div>
  );
};
