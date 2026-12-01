type Source = Readonly<Record<string, string | undefined>>;

type Result<Value> =
  | { readonly value: Value }
  | {
      readonly issues: ReadonlyArray<{
        readonly message: string;
        readonly path: readonly string[];
      }>;
    };

// zod に頼らず、Standard Schema の形をそのまま書く
const schema = <Value>(validate: (input: Source) => Result<Value>) => ({
  '~standard': {
    version: 1,
    vendor: 'fixture',
    validate: (input: unknown) => validate(input as Source),
    types: undefined as unknown as { input: Source; output: Value },
  },
});

export const server = schema<{ GREETING: string }>(({ GREETING }) =>
  GREETING === undefined
    ? { issues: [{ message: 'Required', path: ['GREETING'] }] }
    : { value: { GREETING } },
);

export const client = schema<{ VITE_PAGE_SIZE: number }>(
  ({ VITE_PAGE_SIZE }) => {
    const size = Number(VITE_PAGE_SIZE);
    return Number.isInteger(size)
      ? { value: { VITE_PAGE_SIZE: size } }
      : {
          issues: [
            { message: 'Expected an integer', path: ['VITE_PAGE_SIZE'] },
          ],
        };
  },
);
