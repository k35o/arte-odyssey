'use client';

import { clsx } from 'clsx';
import type { ChangeEvent, FC, FieldsetHTMLAttributes, Ref } from 'react';

import type { Option } from '../../../types/variables';
import { checkedValuesAround } from '../../_internal/checked-values';
import { useRequiredName } from '../../_internal/required-name';
import { Checkbox } from '../checkbox';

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
  onChange: (value: string[]) => void;
  defaultValue?: never;
};

type UncontrolledProps = {
  defaultValue?: readonly string[];
  value?: never;
  onChange?: (value: string[]) => void;
};

type Props = BaseProps & (ControlledProps | UncontrolledProps);

export const CheckboxGroup: FC<Props> = ({
  'aria-labelledby': labelledbyId,
  defaultValue,
  disabled = false,
  invalid = false,
  name,
  onChange,
  options,
  ref,
  required = false,
  value,
  ...rest
}) => {
  const named = useRequiredName(labelledbyId, required);
  const handleChange = (
    _checked: boolean,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    onChange?.(checkedValuesAround(event.currentTarget));
  };

  return (
    <fieldset
      {...rest}
      aria-labelledby={named.labelledby}
      className={clsx(styles.root, disabled && styles.disabled)}
      ref={ref}
    >
      {options.map((option) => (
        <Checkbox
          {...(value === undefined
            ? { defaultChecked: defaultValue?.includes(option.value) }
            : { checked: value.includes(option.value) })}
          disabled={disabled}
          // role="group" は aria-invalid を持てないので、ボックスごとに付ける
          invalid={invalid}
          key={option.value}
          label={option.label}
          name={name}
          onChange={handleChange}
          value={option.value}
        />
      ))}
      {named.wording}
    </fieldset>
  );
};
