import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { UserConfig } from 'vite';
import { describe, expect, it } from 'vite-plus/test';

import { publicEnv } from './env';
import type { PublicEnv } from './env';

const CLIENT = `
export const client = {
  '~standard': {
    version: 1,
    vendor: 'test',
    validate: (input) => ({
      value: Object.fromEntries(
        Object.entries(input).map(([name, value]) => [name, (PRODUCE)(value)]),
      ),
    }),
  },
};
`;

const clientProducing = (produce: string): string =>
  CLIENT.replace('PRODUCE', produce);

// アプリを一時ディレクトリに作り、その root で読む
const publicEnvIn = async (
  files: Readonly<Record<string, string>>,
  {
    config = {},
    mode = 'production',
  }: {
    readonly config?: UserConfig;
    readonly mode?: string;
  } = {},
): Promise<PublicEnv> => {
  const root = await mkdtemp(path.join(tmpdir(), 'k8ordo-env-'));
  try {
    for (const [file, text] of Object.entries(files)) {
      await mkdir(path.dirname(path.join(root, file)), { recursive: true });
      await writeFile(path.join(root, file), text);
    }
    return await publicEnv(root, config, mode);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
};

describe('publicEnv', () => {
  it('puts what the client schema produced in place of the string Vite read for the mode', async () => {
    expect(
      await publicEnvIn(
        {
          'src/env.ts': clientProducing('Number'),
          '.env': 'VITE_PAGE_SIZE=10\nDATABASE_URL=postgres://db\n',
          '.env.staging': 'VITE_PAGE_SIZE=30\n',
        },
        { mode: 'staging' },
      ),
    ).toStrictEqual({
      define: { 'import.meta.env.VITE_PAGE_SIZE': '30' },
      problem: null,
    });
  });

  it('reads the public variables from envDir under envPrefix, as Vite does', async () => {
    expect(
      await publicEnvIn(
        {
          'src/env.ts': clientProducing('(value) => value.toUpperCase()'),
          'env/.env': 'PUBLIC_NAME=site\nVITE_NAME=ignored\n',
        },
        { config: { envDir: 'env', envPrefix: 'PUBLIC_' } },
      ),
    ).toStrictEqual({
      define: { 'import.meta.env.PUBLIC_NAME': '"SITE"' },
      problem: null,
    });
  });

  it('defines nothing without a client schema', async () => {
    expect(
      await publicEnvIn({
        'src/env.ts': CLIENT.replace(
          'export const client',
          'export const server',
        ),
        '.env': 'VITE_PAGE_SIZE=10\n',
      }),
    ).toStrictEqual({ define: {}, problem: null });
  });

  it('defines nothing without src/env.ts', async () => {
    expect(await publicEnvIn({ '.env': 'VITE_PAGE_SIZE=10\n' })).toStrictEqual({
      define: {},
      problem: null,
    });
  });

  it('refuses a value the build cannot write in as JSON, naming the variable', async () => {
    expect(
      await publicEnvIn({
        'src/env.ts': clientProducing('(value) => new Date(value)'),
        '.env': 'VITE_LAUNCH=2026-12-01\n',
      }),
    ).toStrictEqual({
      define: {},
      problem:
        'the client schema src/env.ts exports produces what the build cannot write in as JSON — a public variable is a string, a finite number, a boolean, null, or an array or a plain object of those:\n  VITE_LAUNCH',
    });
  });

  it('says that src/env.ts could not be loaded, rather than throwing', async () => {
    const { define, problem } = await publicEnvIn({
      'src/env.ts': `import './missing';\n${CLIENT}`,
    });
    expect(define).toStrictEqual({});
    expect(problem).toMatch(/^src\/env\.ts could not be loaded: /u);
  });
});
