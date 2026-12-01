import { describe, expect, it, vi } from 'vite-plus/test';

import type { EnvSettings } from './env-store';

const schemaOf = (validate: (input: Record<string, string>) => unknown) => ({
  '~standard': {
    version: 1,
    vendor: 'test',
    validate: (input: unknown) => validate(input as Record<string, string>),
  },
});

const greeting = schemaOf((input) =>
  input.GREETING === undefined
    ? { issues: [{ message: 'Required', path: ['GREETING'] }] }
    : { value: { GREETING: input.GREETING.toUpperCase() } },
);

const settings: EnvSettings = {
  source: {},
  envPrefix: ['VITE_'],
  clientProblem: null,
  lenient: false,
};

// handler が読み込んだばかりの状態から始める
const loaded = async () => {
  vi.resetModules();
  const [{ env }, { settleEnv }] = await Promise.all([
    import('./env'),
    import('./env-store'),
  ]);
  return { read: (): Record<string, unknown> => ({ ...env }), env, settleEnv };
};

describe('env', () => {
  it('throws, naming the handler, before the environment is read', async () => {
    const { read } = await loaded();
    expect(read).toThrow(
      'env is read where the request handler has not loaded src/env.ts',
    );
  });

  it('holds what the server schema produced, not the strings', async () => {
    const { read, settleEnv } = await loaded();
    expect(
      settleEnv({ ...settings, server: greeting, source: { GREETING: 'hi' } }),
    ).toBeNull();
    expect(read()).toStrictEqual({ GREETING: 'HI' });
  });

  it('cannot be written to', async () => {
    const { env, read, settleEnv } = await loaded();
    settleEnv({ ...settings, server: greeting, source: { GREETING: 'hi' } });
    expect(() => {
      Object.assign(env, { GREETING: 'changed' });
    }).toThrow(TypeError);
    expect(read()).toStrictEqual({ GREETING: 'HI' });
  });

  it('stops the handler loading when the environment does not satisfy the schema', async () => {
    const { settleEnv } = await loaded();
    expect(() => settleEnv({ ...settings, server: greeting })).toThrow(
      'the environment does not satisfy the server schema src/env.ts exports:\n  GREETING: Required',
    );
  });

  it('stops the handler loading when the client schema refused', async () => {
    const { settleEnv } = await loaded();
    expect(() =>
      settleEnv({
        ...settings,
        server: greeting,
        source: { GREETING: 'hi' },
        clientProblem: 'the client schema refused',
      }),
    ).toThrow('the client schema refused');
  });

  it('hands the problem back under vite dev, and throws it where env is read', async () => {
    const { read, settleEnv } = await loaded();
    expect(settleEnv({ ...settings, server: greeting, lenient: true })).toBe(
      'the environment does not satisfy the server schema src/env.ts exports:\n  GREETING: Required',
    );
    expect(read).toThrow('GREETING: Required');
  });

  it('lets the handler load without a server schema, and throws where env is read', async () => {
    const { read, settleEnv } = await loaded();
    expect(settleEnv(settings)).toBeNull();
    expect(read).toThrow(
      'env holds nothing: src/env.ts exports no server schema',
    );
  });
});
