import type { Field, ObjectData } from '@k8ordo/field';
import { describe, expectTypeOf, it } from 'vite-plus/test';

import type { ParsedParams } from './paths';

type LocaleLayout = Field<
  { locale: 'en' | 'ja' | undefined; year: number | undefined },
  ObjectData
>;
type ArchivePage = Field<{ year: `${number}-${number}-${number}` }, ObjectData>;

type Archive = ParsedParams<
  '/:locale/:year/:slug',
  [LocaleLayout, ArchivePage]
>;

describe('ParsedParams', () => {
  it('types a param two declarations name by the later one, which runs last', () => {
    expectTypeOf<
      Archive['year']
    >().toEqualTypeOf<`${number}-${number}-${number}`>();
  });

  it('types a declared param as present, since a pattern’s param is never empty', () => {
    expectTypeOf<Archive['locale']>().toEqualTypeOf<'en' | 'ja'>();
  });

  it('keeps the type of a param only an outer declaration names', () => {
    expectTypeOf<Archive['locale']>().toEqualTypeOf<'en' | 'ja'>();
  });

  it('leaves a param no declaration names a string', () => {
    expectTypeOf<Archive['slug']>().toEqualTypeOf<string>();
    expectTypeOf<keyof Archive>().toEqualTypeOf<'locale' | 'year' | 'slug'>();
  });
});
