import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vite-plus/test';

const tsc = path.join(
  path.dirname(
    createRequire(import.meta.url).resolve('typescript/package.json'),
  ),
  'bin/tsc',
);
const envEntry = fileURLToPath(new URL('env.ts', import.meta.url));

// 型のエラー文は型の等しさでは確かめられない。生成した Register を読まない
// アプリを tsc にかけ、エラー文に何が出るかを見る
/** What `tsc` reports about the application's own file. */
const diagnosticsOf = async (source: string): Promise<string> => {
  const dir = await mkdtemp(path.join(tmpdir(), 'framework-env-'));
  try {
    await writeFile(path.join(dir, 'app.ts'), source);
    await writeFile(
      path.join(dir, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          target: 'esnext',
          module: 'esnext',
          moduleResolution: 'bundler',
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          types: [],
          paths: { '@k8ordo/framework/env': [envEntry] },
        },
        files: ['app.ts'],
      }),
    );
    const stdout = await new Promise<string>((resolve) => {
      execFile(
        process.execPath,
        [tsc, '-p', dir, '--pretty', 'false'],
        (_error, output) => {
          resolve(output);
        },
      );
    });
    return stdout
      .split('\n')
      .filter((line) => line.includes('app.ts('))
      .map((line) => line.slice(line.indexOf('app.ts(')))
      .join('\n');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
};

describe('env where no server declaration is registered', () => {
  it('is told why at every name read from it', async () => {
    const output = await diagnosticsOf(`
import { env } from '@k8ordo/framework/env';

export const greeting = env.GREETING;
`);
    expect(output).toBe(
      `app.ts(4,29): error TS2339: Property 'GREETING' does not exist on type 'Readonly<Record<"@k8ordo/framework/env: no server declaration is registered; export server from src/env.ts, generate .k8ordo/ and include it in tsconfig", never>>'.`,
    );
  }, 60_000);
});
