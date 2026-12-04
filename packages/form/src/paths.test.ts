import { field } from '@k8ordo/field';
import { describe, expect, expectTypeOf, it } from 'vite-plus/test';

import { formFields } from './derive/form-fields';
import type { ArrayInputsOf, FieldInputsOf, FieldPathsOf } from './paths';
import { defineForm } from './rules/define-form';
import type {
  FormDefinition,
  FormFieldsDeclaration,
} from './rules/define-form';
import { sameAs } from './rules/rules';
import type {
  CheckboxGroupInput,
  CheckboxInput,
  DerivedArray,
  FieldInput,
  FileInput,
  FormFields,
  NumberInput,
} from './types';
import { useForm } from './use-form';
import type { ArrayView, FieldView, RowView, UseFormReturn } from './use-form';

const talkFields = {
  title: field.string(),
  user: field.object({
    email: field.email(),
    address: field.object({ city: field.string() }),
  }),
  items: field.list(field.object({ name: field.string() })),
  tags: field.list(field.enum(['a', 'b'])),
};

const talkForm = defineForm({ fields: talkFields });

const derived = formFields(talkForm);
const { fields } = derived;

describe('paths and inputs are read off the declarations', () => {
  it('pairs each control path with the type of its input', () => {
    expectTypeOf<FieldInputsOf<typeof talkFields>>().toEqualTypeOf<{
      title: FieldInput;
      'user.email': FieldInput;
      'user.address.city': FieldInput;
      tags: CheckboxGroupInput;
    }>();
    expectTypeOf<FieldPathsOf<typeof talkFields>>().toEqualTypeOf<
      'title' | 'user.email' | 'user.address.city' | 'tags'
    >();
  });

  it('lists repeated rows apart, keyed within the row', () => {
    const scores = field.list(field.number());

    expectTypeOf<ArrayInputsOf<typeof talkFields>>().toEqualTypeOf<{
      items: { name: FieldInput };
    }>();
    expectTypeOf<ArrayInputsOf<{ scores: typeof scores }>>().toEqualTypeOf<{
      scores: { '': NumberInput };
    }>();
  });

  it('reads a declaration whose names are not known as any path', () => {
    const unknownNames: FormFieldsDeclaration = {};
    const meta = field.object(unknownNames);

    expectTypeOf<FieldPathsOf<FormFieldsDeclaration>>().toEqualTypeOf<string>();
    expectTypeOf<
      FieldPathsOf<{ meta: typeof meta }>
    >().toEqualTypeOf<`meta.${string}`>();
  });
});

describe('paths are derived from the fields', () => {
  it('accepts a nested path and rejects a typo at compile time', () => {
    // Never invoked — hooks cannot run outside a render, and every assertion
    // in here is for tsc. A directive that stops erroring fails the build.
    const useCompileTimeOnly = (): void => {
      const form = useForm(derived, {});

      form.field('title');
      form.field('user.email');
      form.field('user.address.city');
      form.field('tags');
      // @ts-expect-error 'titel' is not a field of the form
      form.field('titel');
      // @ts-expect-error 'items' is a list of objects, reached through array()
      form.field('items');

      form.array('items');
      // @ts-expect-error 'user' is an object, not a list
      form.array('user');
      // @ts-expect-error a checkbox group is a field, not repeated rows
      form.array('tags');
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('rejects a rule naming a field the form does not have', () => {
    defineForm({
      fields: talkFields,
      rules: [sameAs('title', 'user.email', '一致しません')],
    });
    defineForm({
      fields: talkFields,
      rules: [
        // @ts-expect-error 'titel' is not a field of the form
        sameAs('titel', 'title', '一致しません'),
      ],
    });

    expect(defineForm).toBeTypeOf('function');
  });

  it('keeps the derived fields addressable without an undefined check', () => {
    expect(fields.title.input.name).toBe('title');
    expect(fields['user.email'].input.type).toBe('email');
  });

  it("types a boolean's box as submitting 'true', and no other input with a value", () => {
    const settings = formFields(
      defineForm({
        fields: {
          title: field.string(),
          notify: field.boolean(),
          address: field.object({ gift: field.boolean({ default: false }) }),
        },
      }),
    );
    // A spread of the other fields has to reach a component that takes
    // `value` only when it is controlled, the way @k8ordo/ui's fields do.
    type Uncontrolled = { name: string; value?: never };

    const useCompileTimeOnly = (): void => {
      const form = useForm(settings);

      const notify: 'true' = form.field('notify').input.value;
      const gift: 'true' = form.field('address.gift').input.value;
      // @ts-expect-error a text field submits what is typed, not a value of its own
      const titleValue: unknown = form.field('title').input.value;

      const title: Uncontrolled = form.field('title').input;
      // @ts-expect-error the box does carry a value
      const box: Uncontrolled = form.field('notify').input;

      expect([notify, gift, titleValue, title, box]).toBeDefined();
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('types each input by the control its declaration derives', () => {
    const kinds = formFields(
      defineForm({
        fields: {
          title: field.string(),
          contact: field.email({ required: true }),
          secret: field.password(),
          starts: field.datetime(),
          plan: field.enum(['free', 'pro']),
          quantity: field.integer({ min: 1 }),
          ratio: field.number({ required: true }),
          notify: field.boolean(),
          avatar: field.file(),
          topics: field.list(field.enum(['a', 'b'])),
        },
      }),
    );

    const useCompileTimeOnly = (): void => {
      const form = useForm(kinds);

      const types: [
        Equal<FieldView, ReturnType<typeof form.field<'title'>>>,
        Equal<FieldView, ReturnType<typeof form.field<'contact'>>>,
        Equal<FieldView, ReturnType<typeof form.field<'secret'>>>,
        Equal<FieldView, ReturnType<typeof form.field<'starts'>>>,
        Equal<FieldView, ReturnType<typeof form.field<'plan'>>>,
        Equal<
          FieldView<NumberInput>,
          ReturnType<typeof form.field<'quantity'>>
        >,
        Equal<FieldView<NumberInput>, ReturnType<typeof form.field<'ratio'>>>,
        Equal<
          FieldView<CheckboxInput>,
          ReturnType<typeof form.field<'notify'>>
        >,
        Equal<FieldView<FileInput>, ReturnType<typeof form.field<'avatar'>>>,
        Equal<
          FieldView<CheckboxGroupInput>,
          ReturnType<typeof form.field<'topics'>>
        >,
      ] = [true, true, true, true, true, true, true, true, true, true];

      // @ts-expect-error a file control cannot take a value back
      const avatar: unknown = form.field('avatar').input.defaultValue;

      expect([types, avatar]).toBeDefined();
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('types each field of a row by its key, as field() types a path', () => {
    const rows = formFields(
      defineForm({
        fields: {
          talks: field.list(
            field.object({
              title: field.string(),
              minutes: field.number({ required: true }),
              topics: field.list(field.enum(['a', 'b'])),
              slides: field.object({ public: field.boolean() }),
            }),
          ),
          scores: field.list(field.number()),
        },
      }),
    );

    const useCompileTimeOnly = (): void => {
      const form = useForm(rows);

      for (const row of form.array('talks').rows) {
        const types: [
          Equal<FieldView, ReturnType<typeof row.field<'title'>>>,
          Equal<
            FieldView<NumberInput>,
            ReturnType<typeof row.field<'minutes'>>
          >,
          Equal<
            FieldView<CheckboxGroupInput>,
            ReturnType<typeof row.field<'topics'>>
          >,
          Equal<
            FieldView<CheckboxInput>,
            ReturnType<typeof row.field<'slides.public'>>
          >,
        ] = [true, true, true, true];
        // @ts-expect-error 'titel' is not a field of the row
        row.field('titel');
        // @ts-expect-error a row of an object names the field it wants
        row.field();
        expect(types).toBeDefined();
      }

      for (const row of form.array('scores').rows) {
        const score: FieldView<NumberInput> = row.field();
        const same: FieldView<NumberInput> = row.field('');
        expect([score, same]).toBeDefined();
      }
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('passes each field of a row to a child that takes its FieldView', () => {
    const rows = formFields(
      defineForm({
        fields: {
          talks: field.list(
            field.object({
              title: field.string(),
              minutes: field.number({ required: true }),
              topics: field.list(field.enum(['a', 'b'])),
            }),
          ),
        },
      }),
    );
    const TextInput = ({ field: view }: { field: FieldView }): string =>
      view.input.name;
    const NumberInputField = ({
      field: view,
    }: {
      field: FieldView<NumberInput>;
    }): string => view.input.name;
    const Group = ({
      field: view,
    }: {
      field: FieldView<CheckboxGroupInput>;
    }): string => view.input.name;

    const useCompileTimeOnly = (): string[] => {
      const form = useForm(rows);
      return form
        .array('talks')
        .rows.flatMap((row) => [
          TextInput({ field: row.field('title') }),
          TextInput({ field: row.field('minutes') }),
          NumberInputField({ field: row.field('minutes') }),
          Group({ field: row.field('topics') }),
        ]);
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });
});

type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

describe('FormFields and UseFormReturn are named by the form', () => {
  const definition = defineForm({
    fields: talkFields,
    rules: [sameAs('title', 'user.email', '一致しません')],
  });

  it('types what formFields returns by the form, whatever its rules', () => {
    const returned: Equal<
      ReturnType<typeof formFields<typeof definition>>,
      FormFields<typeof definition>
    > = true;
    const sameWithoutRules: Equal<
      FormFields<typeof definition>,
      FormFields<typeof talkForm>
    > = true;

    expect([returned, sameWithoutRules]).toBeDefined();
  });

  it('lets a Client Component take the fields as props and keep every path typed', () => {
    const useClientComponent = ({
      fields: props,
    }: {
      fields: FormFields<typeof definition>;
    }): UseFormReturn<typeof definition> => {
      const form = useForm(props);
      form.field('title');
      // @ts-expect-error 'titel' is not a field of the form
      form.field('titel');
      form.array('items');
      // @ts-expect-error a checkbox group is a field, not repeated rows
      form.array('tags');
      return form;
    };

    expect(useClientComponent).toBeTypeOf('function');
  });

  it('passes one field to a child component as its FieldView', () => {
    const TitleInput = ({ field: view }: { field: FieldView }): string =>
      view.input.name;

    const useCompileTimeOnly = (): string => {
      const form = useForm(derived);
      return TitleInput({ field: form.field('title') });
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('passes a whole row to a child that takes its RowView', () => {
    const ItemRow = ({
      row,
    }: {
      row: RowView<typeof talkForm, 'items'>;
    }): string => row.field('name').input.name;

    const useCompileTimeOnly = (): string[] => {
      const form = useForm(derived);
      return form.array('items').rows.map((row) => ItemRow({ row }));
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('names the array types by the form and the list path', () => {
    const useCompileTimeOnly = (): void => {
      const form = useForm(derived);
      const types: [
        Equal<
          ArrayView<typeof talkForm, 'items'>,
          ReturnType<typeof form.array<'items'>>
        >,
        Equal<
          RowView<typeof definition, 'items'>,
          RowView<typeof talkForm, 'items'>
        >,
        Equal<
          DerivedArray<typeof talkForm, 'items'>,
          FormFields<typeof talkForm>['arrays']['items']
        >,
      ] = [true, true, true];
      expect(types).toBeDefined();
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });

  it('refuses a row type that does not name its form and list path', () => {
    // @ts-expect-error a RowView is named by the form and the list path
    type BareRow = (props: { row: RowView }) => string;
    type FieldRow = (props: {
      // @ts-expect-error 'title' is a field, not a list of rows
      row: RowView<typeof talkForm, 'title'>;
    }) => string;
    const children: Array<BareRow | FieldRow> = [];

    expect(children).toHaveLength(0);
  });

  it('carries the form through a component generic over it', () => {
    const useGeneric = <Definition extends FormDefinition>(
      props: FormFields<Definition>,
    ): UseFormReturn<Definition> => useForm(props);

    const useCompileTimeOnly = (): void => {
      const form = useGeneric(derived);
      form.field('user.email');
      // @ts-expect-error 'titel' is not a field of the form
      form.field('titel');
    };

    expect(useCompileTimeOnly).toBeTypeOf('function');
  });
});
