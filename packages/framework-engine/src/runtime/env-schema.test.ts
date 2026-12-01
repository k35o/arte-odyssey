import { describe, expect, it } from 'vite-plus/test';

import { readEnv } from './env-schema';

type Issue = { readonly message: string; readonly path?: readonly string[] };

const schemaOf = (
  validate: (
    input: Readonly<Record<string, string>>,
  ) =>
    | { readonly value: unknown }
    | { readonly issues: readonly Issue[] }
    | Promise<{ readonly value: unknown }>,
) => ({
  '~standard': {
    version: 1,
    vendor: 'test',
    validate: (input: unknown) =>
      validate(input as Readonly<Record<string, string>>),
  },
});

const keepingUndeclared = schemaOf((input) => ({ value: input }));

const VITE = ['VITE_'];

describe('readEnv', () => {
  it('hands the server schema every variable but the public ones', () => {
    expect(
      readEnv(
        'server',
        keepingUndeclared,
        { DATABASE_URL: 'postgres://db', VITE_PAGE_SIZE: '20' },
        VITE,
      ),
    ).toStrictEqual({ values: { DATABASE_URL: 'postgres://db' } });
  });

  it('hands the client schema the public variables only', () => {
    expect(
      readEnv(
        'client',
        keepingUndeclared,
        { DATABASE_URL: 'postgres://db', VITE_PAGE_SIZE: '20' },
        VITE,
      ),
    ).toStrictEqual({ values: { VITE_PAGE_SIZE: '20' } });
  });

  it('reads only the variables the schema asks for, never the whole environment', () => {
    const listing = new Proxy(
      { DATABASE_URL: 'postgres://db' },
      {
        ownKeys: () => {
          throw new Error('the environment was listed');
        },
      },
    );
    const asking = schemaOf((input) => ({
      value: { DATABASE_URL: input.DATABASE_URL },
    }));
    expect(readEnv('server', asking, listing, VITE)).toStrictEqual({
      values: { DATABASE_URL: 'postgres://db' },
    });
  });

  it('names every variable the schema refused, with its message', () => {
    const refusing = schemaOf(() => ({
      issues: [
        { message: 'Required', path: ['DATABASE_URL'] },
        { message: 'Invalid URL', path: ['CACHE_URL'] },
      ],
    }));
    expect(readEnv('server', refusing, {}, VITE)).toStrictEqual({
      problem: [
        'the environment does not satisfy the server schema src/env.ts exports:',
        '  DATABASE_URL: Required',
        '  CACHE_URL: Invalid URL',
      ].join('\n'),
    });
  });

  it('leaves out a message that quotes the value it refused', () => {
    const quoting = schemaOf((input) => ({
      issues: [
        {
          message: `Expected a URL but received "${String(input.SECRET)}"`,
          path: ['SECRET'],
        },
      ],
    }));
    expect(
      readEnv('server', quoting, { SECRET: 's3cr3t-token' }, VITE),
    ).toStrictEqual({
      problem: [
        'the environment does not satisfy the server schema src/env.ts exports:',
        '  SECRET: refused — the schema’s message quotes the value, so it is left out',
      ].join('\n'),
    });
  });

  it('says a public variable the server schema asks for is the client’s', () => {
    const asking = schemaOf(() => ({
      issues: [{ message: 'Required', path: ['VITE_API_KEY'] }],
    }));
    expect(
      readEnv('server', asking, { VITE_API_KEY: 'key' }, VITE),
    ).toStrictEqual({
      problem: [
        'the environment does not satisfy the server schema src/env.ts exports:',
        '  VITE_API_KEY: starts with envPrefix (VITE_), which makes it public — declare it in client and read it as import.meta.env.VITE_API_KEY',
      ].join('\n'),
    });
  });

  it('refuses a variable the schema produces on the other side', () => {
    const defaulting = schemaOf(() => ({ value: { API_URL: 'https://api' } }));
    expect(
      readEnv('client', defaulting, {}, ['VITE_', 'PUBLIC_']),
    ).toStrictEqual({
      problem: [
        'the client schema src/env.ts exports produces a variable of the other side:',
        '  API_URL: does not start with envPrefix (VITE_ or PUBLIC_), which a variable the browser reads is named with — rename it, or declare it in server',
      ].join('\n'),
    });
  });

  it('refuses a schema that validates asynchronously', () => {
    const waiting = schemaOf(async () => ({ value: {} }));
    expect(readEnv('server', waiting, {}, VITE)).toStrictEqual({
      problem:
        'the server schema src/env.ts exports validates asynchronously, and the environment is read before anything could wait for it',
    });
  });

  it('refuses a schema that produces anything but an object', () => {
    const listing = schemaOf((input) => ({ value: Object.keys(input) }));
    expect(readEnv('server', listing, {}, VITE)).toStrictEqual({
      problem:
        'the server schema src/env.ts exports has to produce an object, a property per variable, and produced an array',
    });
  });

  it('refuses an export that is not a schema', () => {
    expect(readEnv('client', { VITE_PAGE_SIZE: 20 }, {}, VITE)).toStrictEqual({
      problem:
        'src/env.ts exports client, which is not a schema — it takes one in the shape Standard Schema describes, as zod’s z.object() is',
    });
  });
});
