import { field as builders } from '@k8ordo/field';
import type {
  Field,
  FieldData,
  ListData,
  ScalarData,
  StateBuilders,
  ValuesOf,
} from '@k8ordo/field';

/**
 * The builders of the values a state declares: `field.integer({ min: 1,
 * default: 1 })`, `field.list(field.enum(['sale', 'new']))`. Nothing is
 * required — an absent value reads as its default — and a declaration is
 * plain data, so a form reads a url declaration as its fields.
 */
export const field: StateBuilders = builders;

/** A value a URL param holds: one string, or a list of them. */
export type UrlField =
  | Field<unknown, ScalarData>
  | Field<unknown, ListData & { readonly item: ScalarData }>;

export type UrlFields = Readonly<Record<string, UrlField>>;

/** The one value a URL's fragment holds. */
export type HashField = Field<unknown, ScalarData>;

/** The values a history entry, Web Storage or a cookie holds: anything JSON keeps. */
export type StoredFields = Readonly<Record<string, Field>>;

const isScalar = (declared: FieldData): boolean =>
  declared['~kind'] !== 'list' &&
  declared['~kind'] !== 'object' &&
  declared['~kind'] !== 'file' &&
  declared['~kind'] !== 'password';

export const refuseUnheld = (
  api: string,
  place: 'url' | 'hash' | 'entry' | 'local' | 'session' | 'cookie',
  name: string,
  declared: FieldData,
): void => {
  const refuse = (problem: string): never => {
    throw new TypeError(`${api}: ${place} field "${name}" ${problem}`);
  };
  const kind = declared['~kind'];
  if (kind === 'file' || kind === 'password') {
    refuse(`is a ${kind}, which a state never holds`);
  }
  if ('required' in declared && declared.required === true) {
    refuse('is required — a state reads an absent value as its default');
  }
  if (place === 'url' || place === 'hash') {
    if (kind === 'list' && place === 'url') {
      if (!isScalar(declared.item)) {
        refuse(
          `is a list of ${declared.item['~kind']}, which a URL cannot spell`,
        );
      }
      if (declared.default !== undefined) {
        refuse(
          'is a list with a default — an absent param and an empty list are the same URL, so its default is always []',
        );
      }
    } else if (!isScalar(declared)) {
      refuse(
        `is a${kind === 'object' ? 'n' : ''} ${kind}, which a ${place === 'url' ? 'URL param' : 'fragment'} cannot spell`,
      );
    }
    return;
  }
  if (kind === 'list') {
    refuseUnheld(api, place, `${name}[]`, declared.item);
  } else if (kind === 'object') {
    for (const [key, child] of Object.entries(declared.fields)) {
      refuseUnheld(api, place, `${name}.${key}`, child);
    }
  }
};

/**
 * The values a definition's fields read as. For the wide definition type
 * (what a store takes) it has no keys: a method taking values is
 * contravariant, and a record of every name would refuse each concrete
 * definition.
 */
export type FieldValues<Fields> = StoredFields extends Fields
  ? // oxlint-disable-next-line typescript/no-generated-empty-object-type -- 広い型ではキーの無い値にする。object では具体的な定義の値を受けられない
    Record<never, never>
  : ValuesOf<Fields>;
