'use client';

import { clsx } from 'clsx';
import type { FC, InputHTMLAttributes, Ref } from 'react';
import { useId } from 'react';
import { useFormStatus } from 'react-dom';

import { getMessages } from '../../../i18n/current';
import { useChangeAction } from '../../_internal/change-action';
import {
  describedByWith,
  FieldMessage,
  hasErrorText,
} from '../../_internal/field-message';
import { ignoreClick } from '../../_internal/ignore-changes';

import fieldMessage from '../../_internal/field-message.module.css';
import highContrast from '../../_internal/high-contrast.module.css';
import requiredMark from '../../_internal/required-mark.module.css';
import srOnly from '../../_internal/sr-only.module.css';
import styles from './switch.module.css';

type BaseProps = {
  errorText?: string;
  helpText?: string;
  invalid?: boolean;
  label: string;
  ref?: Ref<HTMLInputElement>;
  value?: string;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  | 'type'
  | 'role'
  | 'className'
  | 'style'
  | 'value'
  | 'onChange'
  | 'defaultChecked'
  | 'checked'
  | 'children'
>;

type ControlledProps = {
  checked: boolean;
  /**
   * Called in a transition with the state the user switched to. The switch
   * shows it at once and, until a returned promise settles, sets
   * `aria-busy` and ignores further switching.
   */
  changeAction: (checked: boolean) => void | Promise<void>;
  defaultChecked?: never;
};

type UncontrolledProps = {
  defaultChecked?: boolean;
  checked?: never;
  /**
   * Called in a transition with the state the user switched to. Until a
   * returned promise settles, the switch sets `aria-busy` and ignores further
   * switching.
   */
  changeAction?: (checked: boolean) => void | Promise<void>;
};

type Props = BaseProps & (ControlledProps | UncontrolledProps);

export const Switch: FC<Props> = ({
  'aria-describedby': describedby,
  checked,
  defaultChecked,
  id,
  disabled = false,
  errorText,
  helpText,
  invalid = false,
  required = false,
  label,
  changeAction,
  ref,
  ...rest
}) => {
  const messages = getMessages();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = { id: inputId, errorText, helpText };
  const { pending: formPending } = useFormStatus();
  const { value, busy, change } = useChangeAction({
    value: checked,
    defaultValue: defaultChecked ?? false,
    changeAction,
  });
  const pending = formPending || busy;
  const disabledResolved = disabled || pending;
  const invalidResolved = invalid || hasErrorText(errorText);

  return (
    <span className={fieldMessage.field}>
      <label
        className={clsx(styles.root, disabledResolved && styles.disabled)}
        htmlFor={inputId}
        onClickCapture={pending ? ignoreClick : undefined}
      >
        <span className={styles.control}>
          <input
            {...rest}
            {...(checked === undefined
              ? { defaultChecked }
              : { checked: value })}
            aria-busy={busy || undefined}
            aria-describedby={describedByWith(describedby, message)}
            aria-disabled={pending || undefined}
            aria-invalid={invalidResolved}
            aria-required={required}
            className={clsx(srOnly.srOnly, styles.input)}
            disabled={disabled}
            id={inputId}
            onChange={(event) => {
              change(event.target.checked);
            }}
            ref={ref}
            required={required}
            // eslint-disable-next-line jsx-a11y/role-has-required-aria-props -- checkbox の input はネイティブの checked がそのまま switch の状態になる。aria-checked を別に持つと form の reset でずれる
            role="switch"
            type="checkbox"
          />
          <span
            aria-hidden
            className={clsx(
              styles.track,
              disabledResolved ? styles.trackDisabled : styles.trackEnabled,
              invalidResolved && styles.invalid,
              highContrast.edge,
            )}
          >
            <span
              className={clsx(
                styles.thumb,
                highContrast.edge,
                disabledResolved && styles.thumbDisabled,
              )}
            />
          </span>
        </span>
        {label ? (
          <span>
            {label}
            {required && (
              <span aria-hidden className={requiredMark.mark}>
                {messages.required}
              </span>
            )}
          </span>
        ) : null}
      </label>
      <FieldMessage {...message} />
    </span>
  );
};
