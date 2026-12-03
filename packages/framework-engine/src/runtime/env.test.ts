import { field } from '@k8ordo/field';
import { describe, expect, it, vi } from 'vite-plus/test';

import type { EnvSettings } from './env-store';

const greeting = field.object({
  GREETING: field.string({ required: true }),
  RETRIES: field.integer({ default: 3 }),
});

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

  it('holds what the server declaration read, not the strings', async () => {
    const { read, settleEnv } = await loaded();
    expect(
      settleEnv({
        ...settings,
        server: greeting,
        source: { GREETING: 'hi', RETRIES: '5' },
      }),
    ).toBeNull();
    expect(read()).toStrictEqual({ GREETING: 'hi', RETRIES: 5 });
  });

  it('cannot be written to', async () => {
    const { env, read, settleEnv } = await loaded();
    settleEnv({ ...settings, server: greeting, source: { GREETING: 'hi' } });
    expect(() => {
      Object.assign(env, { GREETING: 'changed' });
    }).toThrow(TypeError);
    expect(read()).toStrictEqual({ GREETING: 'hi', RETRIES: 3 });
  });

  it('stops the handler loading when the environment does not satisfy the declaration', async () => {
    const { settleEnv } = await loaded();
    expect(() => settleEnv({ ...settings, server: greeting })).toThrow(
      'the environment does not satisfy the server declaration src/env.ts exports:\n  GREETING: is missing',
    );
  });

  it('stops the handler loading when the client declaration refused', async () => {
    const { settleEnv } = await loaded();
    expect(() =>
      settleEnv({
        ...settings,
        server: greeting,
        source: { GREETING: 'hi' },
        clientProblem: 'the client declaration refused',
      }),
    ).toThrow('the client declaration refused');
  });

  it('hands the problem back under vite dev, and throws it where env is read', async () => {
    const { read, settleEnv } = await loaded();
    expect(settleEnv({ ...settings, server: greeting, lenient: true })).toBe(
      'the environment does not satisfy the server declaration src/env.ts exports:\n  GREETING: is missing',
    );
    expect(read).toThrow('GREETING: is missing');
  });

  it('lets the handler load without a server declaration, and throws where env is read', async () => {
    const { read, settleEnv } = await loaded();
    expect(settleEnv(settings)).toBeNull();
    expect(read).toThrow(
      'env holds nothing: src/env.ts exports no server declaration',
    );
  });
});
