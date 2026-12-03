import type { ListData } from '@k8ordo/field';

import { declaredOf } from '../declared';
import type { Control } from '../declared';
import type { FormDefinition } from '../rules/define-form';
import { deriveRule } from '../rules/rules';
import type { DerivedRule } from '../rules/rules';
import type {
  AnyDerivedArray,
  AnyFieldInput,
  DerivedField,
  FormFields,
} from '../types';
import { inputOf } from './input';
import { messageFor, messagesOf } from './messages';

const INDEX = '{index}';

const derive = (
  api: string,
  name: string,
  control: Control,
): DerivedField<AnyFieldInput> => {
  const { field, group } = control;
  return {
    input: inputOf(name, control),
    messages: messagesOf(api, control),
    secret: field['~kind'] === 'password',
    ...(group && field['~kind'] === 'list'
      ? {
          group: {
            ...(field.min === undefined ? {} : { minItems: field.min }),
            ...(field.max === undefined ? {} : { maxItems: field.max }),
          },
        }
      : {}),
  };
};

// 組の数の制約に当たる属性は無い（box の required はその box を必須にする）。
// 宣言した rules と同じく、ブラウザも走らせる rule として渡す
const countRulesOf = (
  api: string,
  name: string,
  list: ListData,
): DerivedRule[] => [
  ...(list.min === undefined || list.min === 0
    ? []
    : [
        {
          kind: 'minChecked' as const,
          field: name,
          min: list.min,
          message: messageFor(api, list, 'tooFew'),
        },
      ]),
  ...(list.max === undefined
    ? []
    : [
        {
          kind: 'maxChecked' as const,
          field: name,
          max: list.max,
          message: messageFor(api, list, 'tooMany'),
        },
      ]),
];

/**
 * What a form's page renders, derived on the server from its definition: the
 * attributes of every control, the words for each way the browser can refuse
 * it in the current locale, the repeated rows, and the rules HTML has no
 * attribute for. Plain data, handed to `useForm` as a prop.
 */
export const formFields = <Definition extends FormDefinition>(
  definition: Definition,
): FormFields<Definition> => {
  const api = 'formFields';
  const { controls, rows } = declaredOf(api, definition.fields);
  const fields: Record<string, DerivedField<AnyFieldInput>> = {};
  const rules: DerivedRule[] = definition.rules.map(deriveRule);
  for (const [name, control] of controls) {
    fields[name] = derive(api, name, control);
    if (control.group && control.field['~kind'] === 'list') {
      rules.push(...countRulesOf(api, name, control.field));
    }
  }
  const arrays: Record<string, AnyDerivedArray> = {};
  for (const [path, { list, item }] of rows) {
    arrays[path] = {
      path,
      ...(list.min === undefined ? {} : { minItems: list.min }),
      ...(list.max === undefined ? {} : { maxItems: list.max }),
      item: Object.fromEntries(
        [...item].map(([key, control]) => [
          key,
          derive(
            api,
            key === '' ? `${path}[${INDEX}]` : `${path}[${INDEX}].${key}`,
            control,
          ),
        ]),
      ),
    };
  }
  return { fields, arrays, rules } as unknown as FormFields<Definition>;
};
