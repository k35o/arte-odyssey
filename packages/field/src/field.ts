import type {
  BooleanData,
  EnumData,
  Field,
  FieldData,
  FileData,
  ListData,
  FieldMessages,
  NumberData,
  ObjectData,
  TextData,
  TextKind,
  TimeData,
  TimeKind,
  ValueOf,
  ValuesOf,
} from './kinds';
import { patternOf, read } from './read';

/**
 * What the place a package declares for accepts beyond the shared options:
 * `required` where a missing value is refused rather than defaulted (a form,
 * an environment variable), `messages` where a visitor is shown why (a form).
 */
export type Mode = {
  readonly required: boolean;
  readonly messages: boolean;
};

type Extra<
  M extends Mode,
  Required extends boolean,
> = (M['required'] extends true ? { readonly required?: Required } : unknown) &
  (M['messages'] extends true
    ? { readonly messages?: FieldMessages }
    : unknown);

type Present<Value, Default, Required> = [Default] extends [undefined]
  ? [Required] extends [true]
    ? Value
    : Value | undefined
  : Value;

type TextOptions = {
  readonly default?: string;
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly pattern?: string;
};

type TextBuilder<M extends Mode, Kind extends TextKind> = (
  options?: TextOptions & Extra<M, boolean>,
) => Field<string, TextData & { readonly '~kind': Kind }>;

type NumberBuilder<M extends Mode, Kind extends 'number' | 'integer'> = <
  const Default extends number | undefined = undefined,
  const Required extends boolean = false,
>(
  options?: {
    readonly default?: Default;
    readonly min?: number;
    readonly max?: number;
    readonly step?: number;
  } & Extra<M, Required>,
) => Field<
  Present<number, Default, Required>,
  NumberData & { readonly '~kind': Kind }
>;

type BooleanBuilder<M extends Mode> = (
  options?: { readonly default?: boolean } & Extra<M, boolean>,
) => Field<boolean, BooleanData>;

type EnumBuilder<M extends Mode> = <
  const Values extends readonly [string, ...string[]],
  const Default extends Values[number] | undefined = undefined,
  const Required extends boolean = false,
>(
  values: Values,
  options?: { readonly default?: Default } & Extra<M, Required>,
) => Field<Present<Values[number], Default, Required>, EnumData>;

type TimeBuilder<M extends Mode, Kind extends TimeKind> = <
  const Default extends string | undefined = undefined,
  const Required extends boolean = false,
>(
  options?: {
    readonly default?: Default;
    readonly min?: string;
    readonly max?: string;
  } & Extra<M, Required>,
) => Field<
  Present<string, Default, Required>,
  TimeData & { readonly '~kind': Kind }
>;

type Item<F> = Exclude<ValueOf<F>, undefined>;

type ListBuilder<M extends Mode> = <const F extends Field>(
  item: F,
  options?: {
    readonly default?: ReadonlyArray<Item<F>>;
    readonly min?: number;
    readonly max?: number;
  } & (M['messages'] extends true
    ? { readonly messages?: FieldMessages }
    : unknown),
) => Field<Array<Item<F>>, Omit<ListData, 'item'> & { readonly item: F }>;

type ObjectBuilder = <const Fields extends Readonly<Record<string, Field>>>(
  fields: Fields,
) => Field<
  ValuesOf<Fields>,
  Omit<ObjectData, 'fields'> & { readonly fields: Fields }
>;

type FileBuilder<M extends Mode> = <const Required extends boolean = false>(
  options?: { readonly accept?: string } & Extra<M, Required>,
) => Field<[Required] extends [true] ? File : File | undefined, FileData>;

/** The builders of the kinds every place shares. */
export type Builders<M extends Mode> = {
  readonly string: TextBuilder<M, 'string'>;
  readonly email: TextBuilder<M, 'email'>;
  readonly url: TextBuilder<M, 'url'>;
  readonly tel: TextBuilder<M, 'tel'>;
  readonly number: NumberBuilder<M, 'number'>;
  readonly integer: NumberBuilder<M, 'integer'>;
  readonly boolean: BooleanBuilder<M>;
  readonly enum: EnumBuilder<M>;
  readonly date: TimeBuilder<M, 'date'>;
  readonly time: TimeBuilder<M, 'time'>;
  readonly datetime: TimeBuilder<M, 'datetime'>;
  readonly list: ListBuilder<M>;
  readonly object: ObjectBuilder;
};

type FormMode = { readonly required: true; readonly messages: true };

/** A form's builders: the shared kinds, and the two only a form holds. */
export type FormBuilders = Builders<FormMode> & {
  readonly password: TextBuilder<FormMode, 'password'>;
  readonly file: FileBuilder<FormMode>;
};

/** A state's builders: nothing is required, and a visitor is shown nothing. */
export type StateBuilders = Builders<{
  readonly required: false;
  readonly messages: false;
}>;

/** A route param's or an environment variable's builders. */
export type TextBuilders = Builders<{
  readonly required: true;
  readonly messages: false;
}>;

const COMMON = ['default', 'required', 'messages'];
const OPTIONS: Readonly<Record<FieldData['~kind'], readonly string[]>> = {
  string: [...COMMON, 'minLength', 'maxLength', 'pattern'],
  email: [...COMMON, 'minLength', 'maxLength', 'pattern'],
  url: [...COMMON, 'minLength', 'maxLength', 'pattern'],
  tel: [...COMMON, 'minLength', 'maxLength', 'pattern'],
  password: [...COMMON, 'minLength', 'maxLength', 'pattern'],
  number: [...COMMON, 'min', 'max', 'step'],
  integer: [...COMMON, 'min', 'max', 'step'],
  boolean: COMMON,
  enum: COMMON,
  date: [...COMMON, 'min', 'max'],
  time: [...COMMON, 'min', 'max'],
  datetime: [...COMMON, 'min', 'max'],
  file: ['required', 'messages', 'accept'],
  list: ['default', 'min', 'max', 'messages'],
  object: [],
};

const define = <Data extends FieldData>(
  options: Readonly<Record<string, unknown>> | undefined,
  data: Data,
): Data => {
  const api = `field.${data['~kind']}`;
  const refuse = (problem: string): never => {
    throw new TypeError(`${api}: ${problem}`);
  };
  const unknown = Object.keys(options ?? {}).filter(
    (key) => !OPTIONS[data['~kind']].includes(key),
  );
  if (unknown.length > 0) {
    refuse(`takes no ${unknown.map((key) => JSON.stringify(key)).join(', ')}`);
  }
  const { min, max } = options ?? {};
  if (
    min !== undefined &&
    max !== undefined &&
    (min as number) > (max as number)
  ) {
    refuse(`min ${JSON.stringify(min)} is above max ${JSON.stringify(max)}`);
  }
  if (data['~kind'] === 'enum') {
    const { values } = data;
    if (values.length === 0) refuse('needs at least one value');
    if (new Set(values).size !== values.length) {
      refuse(`lists a value twice: ${JSON.stringify(values)}`);
    }
  }
  if ('pattern' in data && data.pattern !== undefined) {
    try {
      patternOf(data);
    } catch {
      refuse(
        `pattern ${JSON.stringify(data.pattern)} is not a regular expression the v flag accepts`,
      );
    }
  }
  if ('default' in data && data.default !== undefined) {
    const { issues } = read({ ...data, default: undefined }, data.default);
    if (issues[0] !== undefined) {
      refuse(
        `default ${JSON.stringify(data.default)} is refused by its own constraints (${issues[0].flag})`,
      );
    }
  }
  return Object.freeze(data);
};

const text =
  (kind: TextKind) =>
  (options?: Readonly<Record<string, unknown>>): TextData =>
    define(options, { ...options, '~kind': kind });

const number =
  (kind: 'number' | 'integer') =>
  (options?: Readonly<Record<string, unknown>>): NumberData =>
    define(options, { ...options, '~kind': kind });

const time =
  (kind: TimeKind) =>
  (options?: Readonly<Record<string, unknown>>): TimeData =>
    define(options, { ...options, '~kind': kind });

/**
 * Every builder. A package hands its users the ones its places hold, typed
 * as `StateBuilders`, `FormBuilders` or `TextBuilders`: the declaration is
 * the same data whichever package built it, so a form reads a state's.
 */
export const field: FormBuilders = {
  string: text('string'),
  email: text('email'),
  url: text('url'),
  tel: text('tel'),
  password: text('password'),
  number: number('number'),
  integer: number('integer'),
  boolean: (options?: Readonly<Record<string, unknown>>): BooleanData =>
    define(options, { ...options, '~kind': 'boolean' }),
  enum: (
    values: readonly string[],
    options?: Readonly<Record<string, unknown>>,
  ): EnumData =>
    define(options, { ...options, '~kind': 'enum', values: [...values] }),
  date: time('date'),
  time: time('time'),
  datetime: time('datetime'),
  file: (options?: Readonly<Record<string, unknown>>): FileData =>
    define(options, { ...options, '~kind': 'file' }),
  list: (
    item: FieldData,
    options?: Readonly<Record<string, unknown>>,
  ): ListData => define(options, { ...options, '~kind': 'list', item }),
  object: (fields: Readonly<Record<string, FieldData>>): ObjectData =>
    define(undefined, { '~kind': 'object', fields: { ...fields } }),
} as FormBuilders;
