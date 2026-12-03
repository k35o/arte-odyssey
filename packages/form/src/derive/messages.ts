import type { FieldData, Flag } from '@k8ordo/field';

import type { Control } from '../declared';
import { getMessages } from '../i18n/current';
import { flagsOf } from './input';

/**
 * The words for one refusal: the field's own `messages`, else the built-in
 * words in the current locale. A function is called here, so a message that
 * follows the request is worded in whichever request reports it.
 */
export const messageFor = (
  api: string,
  field: FieldData,
  flag: Flag,
): string => {
  const own =
    'messages' in field && field.messages !== undefined
      ? field.messages[flag]
      : undefined;
  if (own !== undefined) return typeof own === 'function' ? own() : own;
  return getMessages(api)[flag](field);
};

export const messagesOf = (
  api: string,
  control: Control,
): Partial<Record<Flag, string>> =>
  Object.fromEntries(
    flagsOf(control).map((flag) => [
      flag,
      messageFor(api, control.field, flag),
    ]),
  );
