'use client';

import { clsx } from 'clsx';
import type { FC, FieldsetHTMLAttributes, ReactNode, Ref } from 'react';
import { useId } from 'react';
import { useFormStatus } from 'react-dom';

import { useChangeAction } from '../../_internal/change-action';
import { checkedValuesAround } from '../../_internal/checked-values';
import { ignoreClick } from '../../_internal/ignore-changes';
import { useRequiredName } from '../../_internal/required-name';
import { CheckIcon } from '../../icons/check';

import srOnly from '../../_internal/sr-only.module.css';
import styles from './checkbox-card.module.css';

export type CheckboxCardOption = Readonly<{
  value: string;
  label: string;
  description?: string;
  visual?: ReactNode;
  disabled?: boolean;
}>;

type BaseProps = {
  'aria-labelledby': string;
  invalid?: boolean;
  options: readonly CheckboxCardOption[];
  ref?: Ref<HTMLFieldSetElement>;
  // fieldset にも、1 つのチェックボックスにも「1 つ以上」を求める required は無い。
  // 属性には描かず、グループの名前に必須の文言を足して伝える
  required?: boolean;
} & Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  | 'className'
  | 'style'
  | 'children'
  | 'onChange'
  | 'defaultValue'
  | 'aria-labelledby'
  | 'role'
>;

type ControlledProps = {
  value: readonly string[];
  /**
   * Called in a transition with the options checked after the user's change. The cards show it at once and,
   * until a returned promise settles, the group sets `aria-busy` and ignores
   * further changes.
   */
  changeAction: (value: string[]) => void | Promise<void>;
  defaultValue?: never;
};

type UncontrolledProps = {
  defaultValue?: readonly string[];
  value?: never;
  /**
   * Called in a transition with the options checked after the user's change. Until a returned promise settles,
   * the group sets `aria-busy` and ignores further changes.
   */
  changeAction?: (value: string[]) => void | Promise<void>;
};

type Props = BaseProps & (ControlledProps | UncontrolledProps);

export const CheckboxCard: FC<Props> = ({
  'aria-labelledby': labelledbyId,
  name,
  disabled = false,
  invalid = false,
  options,
  value,
  defaultValue,
  changeAction,
  ref,
  required = false,
  ...rest
}) => {
  const groupId = useId();
  const named = useRequiredName(labelledbyId, required);
  const isControlled = value !== undefined;
  const { pending: formPending } = useFormStatus();
  const shown = useChangeAction<readonly string[], string[]>({
    value,
    defaultValue: defaultValue ?? [],
    changeAction,
  });
  const pending = formPending || shown.busy;
  const disabledResolved = disabled || pending;

  return (
    <fieldset
      {...rest}
      aria-busy={shown.busy || undefined}
      aria-labelledby={named.labelledby}
      className={clsx(styles.root, disabledResolved && styles.rootDisabled)}
      ref={ref}
      role="group"
    >
      {options.map((option) => {
        const optionDisabled = disabled || option.disabled === true;
        const hasDescription =
          option.description !== undefined && option.description !== '';
        const hasVisual = option.visual !== undefined && option.visual !== null;
        const optionId = `${groupId}-${option.value}`;

        return (
          <label
            className={clsx(
              styles.card,
              invalid && styles.invalid,
              (optionDisabled || pending) && styles.disabled,
            )}
            id={optionId}
            key={option.value}
            onClickCapture={pending ? ignoreClick : undefined}
          >
            <input
              aria-describedby={
                hasDescription ? `${optionId}-description` : undefined
              }
              aria-disabled={pending || undefined}
              // role="group" は aria-invalid を持てないので、ボックスごとに付ける
              aria-invalid={invalid}
              aria-labelledby={`${optionId}-label`}
              {...(isControlled
                ? { checked: shown.value.includes(option.value) }
                : { defaultChecked: defaultValue?.includes(option.value) })}
              className={clsx(srOnly.srOnly, styles.input)}
              disabled={optionDisabled}
              name={name}
              onChange={(event) => {
                shown.change(checkedValuesAround(event.currentTarget));
              }}
              type="checkbox"
              value={option.value}
            />
            {hasVisual ? (
              <span aria-hidden className={styles.visual}>
                {option.visual}
              </span>
            ) : null}
            <span className={styles.text}>
              <span className={styles.label} id={`${optionId}-label`}>
                {option.label}
              </span>
              {hasDescription ? (
                <span
                  className={styles.description}
                  id={`${optionId}-description`}
                >
                  {option.description}
                </span>
              ) : null}
            </span>
            <span aria-hidden className={styles.box}>
              <CheckIcon size="sm" />
            </span>
          </label>
        );
      })}
      {named.wording}
    </fieldset>
  );
};
