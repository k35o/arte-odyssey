'use client';

import { clsx } from 'clsx';
import type { FC, FieldsetHTMLAttributes, Ref } from 'react';

import type { Option } from '../../../types/variables';
import { useChangeAction } from '../../_internal/change-action';
import { checkedValuesAround } from '../../_internal/checked-values';
import { useRequiredName } from '../../_internal/required-name';
import { CheckboxField } from '../checkbox/checkbox';

import styles from './checkbox-group.module.css';

type BaseProps = {
  'aria-labelledby': string;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  options: readonly Option[];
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
  | 'disabled'
  | 'name'
  | 'aria-labelledby'
  | 'role'
>;

type ControlledProps = {
  value: readonly string[];
  /**
   * Called in a transition with the options checked after the user's change.
   * The boxes show them at once and, until a returned promise settles, the
   * group sets `aria-busy` and ignores further checking.
   */
  changeAction: (value: string[]) => void | Promise<void>;
  defaultValue?: never;
};

type UncontrolledProps = {
  defaultValue?: readonly string[];
  value?: never;
  /**
   * Called in a transition with the options checked after the user's change.
   * Until a returned promise settles, the group sets `aria-busy` and ignores
   * further checking.
   */
  changeAction?: (value: string[]) => void | Promise<void>;
};

type Props = BaseProps & (ControlledProps | UncontrolledProps);

export const CheckboxGroup: FC<Props> = ({
  'aria-labelledby': labelledbyId,
  defaultValue,
  disabled = false,
  invalid = false,
  name,
  changeAction,
  options,
  ref,
  required = false,
  value,
  ...rest
}) => {
  const named = useRequiredName(labelledbyId, required);
  const shown = useChangeAction<readonly string[], string[]>({
    value,
    defaultValue: defaultValue ?? [],
    changeAction,
  });

  return (
    <fieldset
      {...rest}
      aria-busy={shown.busy || undefined}
      aria-labelledby={named.labelledby}
      className={clsx(styles.root, disabled && styles.disabled)}
      ref={ref}
    >
      {options.map((option) => (
        <CheckboxField
          {...(value === undefined
            ? { defaultChecked: defaultValue?.includes(option.value) }
            : { checked: shown.value.includes(option.value) })}
          busy={shown.busy}
          disabled={disabled}
          // role="group" は aria-invalid を持てないので、ボックスごとに付ける
          invalid={invalid}
          key={option.value}
          label={option.label}
          name={name}
          onChange={(event) => {
            shown.change(checkedValuesAround(event.currentTarget));
          }}
          value={option.value}
        />
      ))}
      {named.wording}
    </fieldset>
  );
};
