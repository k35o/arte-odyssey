import type { FieldData, Flag } from '@k8ordo/field';

import type { Control } from '../declared';
import type { AnyFieldInput } from '../types';

const TYPE: Partial<Record<FieldData['~kind'], string>> = {
  email: 'email',
  url: 'url',
  tel: 'tel',
  password: 'password',
  number: 'number',
  integer: 'number',
  boolean: 'checkbox',
  date: 'date',
  time: 'time',
  datetime: 'datetime-local',
  file: 'file',
};

const defined = <T extends Record<string, unknown>>(record: T): T =>
  Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined),
  ) as T;

export const inputOf = (
  name: string,
  { field, group }: Control,
): AnyFieldInput => {
  if (group) return { name };
  const required =
    'required' in field && field.required === true ? true : undefined;
  switch (field['~kind']) {
    case 'number':
    case 'integer':
      return defined({
        name,
        type: 'number',
        required,
        min: field.min,
        max: field.max,
        step: field.step ?? (field['~kind'] === 'integer' ? 1 : 'any'),
      });
    case 'boolean':
      return defined({ name, type: 'checkbox', value: 'true', required });
    case 'date':
    case 'time':
    case 'datetime':
      return defined({
        name,
        type: TYPE[field['~kind']],
        required,
        min: field.min,
        max: field.max,
      });
    case 'file':
      return defined({ name, type: 'file', required, accept: field.accept });
    case 'enum':
      return defined({ name, required });
    case 'list':
      return { name };
    default:
      return defined({
        name,
        type: TYPE[field['~kind']],
        required,
        minLength: field.minLength,
        maxLength: field.maxLength,
        pattern: field.pattern,
      });
  }
};

export const flagsOf = ({ field, group }: Control): Flag[] => {
  if (group && field['~kind'] === 'list') {
    return [
      ...(field.min === undefined ? [] : (['tooFew'] as const)),
      ...(field.max === undefined ? [] : (['tooMany'] as const)),
    ];
  }
  const flags: Flag[] = [];
  if ('required' in field && field.required === true) {
    flags.push('valueMissing');
  }
  switch (field['~kind']) {
    case 'email':
    case 'url':
    case 'enum':
      flags.push('typeMismatch');
      break;
    case 'number':
    case 'integer':
      flags.push('badInput', 'stepMismatch');
      break;
    case 'date':
    case 'time':
    case 'datetime':
      flags.push('badInput');
      break;
    default:
      break;
  }
  if ('minLength' in field && field.minLength !== undefined) {
    flags.push('tooShort');
  }
  if ('maxLength' in field && field.maxLength !== undefined) {
    flags.push('tooLong');
  }
  if ('pattern' in field && field.pattern !== undefined) {
    flags.push('patternMismatch');
  }
  if ('min' in field && field.min !== undefined) flags.push('rangeUnderflow');
  if ('max' in field && field.max !== undefined) flags.push('rangeOverflow');
  return flags;
};
