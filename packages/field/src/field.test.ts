import { describe, expect, expectTypeOf, it } from 'vite-plus/test';

import { field } from './field';
import type { StateBuilders, TextBuilders } from './field';
import type { ValueOf } from './kinds';

const state: StateBuilders = field;
const text: TextBuilders = field;

describe('the value types builders declare', () => {
  it('types a value with a default, or required, without undefined', () => {
    const count = field.integer();
    expectTypeOf<ValueOf<typeof count>>().toEqualTypeOf<number | undefined>();
    const page = field.integer({ min: 1, default: 1 });
    expectTypeOf<ValueOf<typeof page>>().toEqualTypeOf<number>();
    const age = field.integer({ required: true });
    expectTypeOf<ValueOf<typeof age>>().toEqualTypeOf<number>();
    const from = field.date();
    expectTypeOf<ValueOf<typeof from>>().toEqualTypeOf<string | undefined>();
  });

  it('types text and a boolean by their empty value, never undefined', () => {
    const q = field.string();
    expectTypeOf<ValueOf<typeof q>>().toEqualTypeOf<string>();
    const open = field.boolean();
    expectTypeOf<ValueOf<typeof open>>().toEqualTypeOf<boolean>();
  });

  it('types an enum as its values', () => {
    const sort = field.enum(['new', 'old']);
    expectTypeOf<ValueOf<typeof sort>>().toEqualTypeOf<
      'new' | 'old' | undefined
    >();
    const tab = field.enum(['a', 'b'], { default: 'a' });
    expectTypeOf<ValueOf<typeof tab>>().toEqualTypeOf<'a' | 'b'>();
  });

  it('types a list as its items, which are never undefined', () => {
    const tags = field.list(field.enum(['sale', 'new']));
    expectTypeOf<ValueOf<typeof tags>>().toEqualTypeOf<Array<'sale' | 'new'>>();
    const pages = field.list(field.integer());
    expectTypeOf<ValueOf<typeof pages>>().toEqualTypeOf<number[]>();
  });

  it('types an object as the values of its fields', () => {
    const filter = field.object({
      q: field.string(),
      min: field.number({ min: 0 }),
      rows: field.list(field.object({ name: field.string() })),
    });
    expectTypeOf<ValueOf<typeof filter>>().toEqualTypeOf<{
      q: string;
      min: number | undefined;
      rows: Array<{ name: string }>;
    }>();
  });

  it('types a file, and a required one without undefined', () => {
    const slides = field.file();
    expectTypeOf<ValueOf<typeof slides>>().toEqualTypeOf<File | undefined>();
    const avatar = field.file({ required: true });
    expectTypeOf<ValueOf<typeof avatar>>().toEqualTypeOf<File>();
  });

  it('keeps the types of a declaration held in a variable', () => {
    const declared = { sort: field.enum(['new', 'old'], { default: 'new' }) };
    expectTypeOf<ValueOf<typeof declared.sort>>().toEqualTypeOf<
      'new' | 'old'
    >();
  });
});

describe('what the types refuse', () => {
  it('refuses an option the kind does not take', () => {
    // @ts-expect-error a string has no min
    expect(() => field.string({ min: 1 })).toThrow(
      /^field\.string: takes no "min"$/u,
    );
  });

  it('refuses an enum default that is not one of its values', () => {
    // @ts-expect-error 'top' is not a value
    expect(() => field.enum(['new', 'old'], { default: 'top' })).toThrow(
      /^field\.enum: default "top" is refused by its own constraints \(typeMismatch\)$/u,
    );
  });

  it('offers required and messages only where a place takes them', () => {
    // @ts-expect-error a state never requires a value: absence is its default
    expect(() => state.string({ required: true })).not.toThrow();
    // @ts-expect-error a visitor is shown nothing a route param refuses
    expect(() => text.string({ messages: {} })).not.toThrow();
    expect(() => text.string({ required: true })).not.toThrow();
  });

  it('refuses a hand-written declaration where a builder is expected', () => {
    const kindOf = (declared: ReturnType<typeof field.string>): string =>
      declared['~kind'];
    // @ts-expect-error a declaration comes from a builder
    expect(kindOf({ type: 'string' })).toBeUndefined();
  });
});

describe('what a builder refuses as it is called', () => {
  it('refuses min above max', () => {
    expect(() => field.integer({ min: 2, max: 1 })).toThrow(
      /^field\.integer: min 2 is above max 1$/u,
    );
  });

  it('refuses an enum with no values or a value listed twice', () => {
    // @ts-expect-error an enum has a value
    expect(() => field.enum([])).toThrow(/needs at least one value/u);
    expect(() => field.enum(['a', 'a'])).toThrow(/lists a value twice/u);
  });

  it('refuses a pattern the v flag does not accept', () => {
    expect(() => field.string({ pattern: '(' })).toThrow(
      /^field\.string: pattern "\(" is not a regular expression the v flag accepts$/u,
    );
  });

  it('refuses a default its own constraints refuse', () => {
    expect(() => field.integer({ min: 1, default: 0 })).toThrow(
      /^field\.integer: default 0 is refused by its own constraints \(rangeUnderflow\)$/u,
    );
    expect(() => field.date({ default: '2026-02-30' })).toThrow(/badInput/u);
    expect(() =>
      field.list(field.integer({ min: 1 }), { default: [0] }),
    ).toThrow(/^field\.list: default \[0\] is refused/u);
  });

  it('returns plain data that cannot be changed afterwards', () => {
    const page = field.integer({ min: 1, default: 1 });
    expect(page).toStrictEqual({ '~kind': 'integer', min: 1, default: 1 });
    expect(Object.isFrozen(page)).toBe(true);
  });
});
