import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { UserConfig } from 'vite';
import { describe, expect, it } from 'vite-plus/test';

import { publicEnv } from './env';
import type { PublicEnv } from './env';

// 一時ディレクトリのアプリは @k8ordo/framework を解決できないので、field が
// 返すデータをそのまま書く
const declaring = (side: 'client' | 'server', fields: string): string =>
  `export const ${side} = { '~kind': 'object', fields: { ${fields} } };\n`;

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
  it('puts what the client declaration read in place of the string Vite read for the mode', async () => {
    expect(
      await publicEnvIn(
        {
          'src/env.ts': declaring(
            'client',
            "VITE_PAGE_SIZE: { '~kind': 'integer' }",
          ),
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
          'src/env.ts': declaring(
            'client',
            "PUBLIC_NAME: { '~kind': 'string' }",
          ),
          'env/.env': 'PUBLIC_NAME=site\nVITE_NAME=ignored\n',
        },
        { config: { envDir: 'env', envPrefix: 'PUBLIC_' } },
      ),
    ).toStrictEqual({
      define: { 'import.meta.env.PUBLIC_NAME': '"site"' },
      problem: null,
    });
  });

  it('defines nothing without a client declaration', async () => {
    expect(
      await publicEnvIn({
        'src/env.ts': declaring('server', "DATABASE_URL: { '~kind': 'url' }"),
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

  it('defines a variable the environment does not hold as undefined', async () => {
    expect(
      await publicEnvIn({
        'src/env.ts': declaring('client', "VITE_LIMIT: { '~kind': 'integer' }"),
      }),
    ).toStrictEqual({
      define: { 'import.meta.env.VITE_LIMIT': 'undefined' },
      problem: null,
    });
  });

  it('says that src/env.ts could not be loaded, rather than throwing', async () => {
    const { define, problem } = await publicEnvIn({
      'src/env.ts': `import './missing';\n${declaring('client', '')}`,
    });
    expect(define).toStrictEqual({});
    expect(problem).toMatch(/^src\/env\.ts could not be loaded: /u);
  });
});
