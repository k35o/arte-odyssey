import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const tsc = path.join(
  path.dirname(
    createRequire(import.meta.url).resolve('typescript/package.json'),
  ),
  'bin/tsc',
);

// Register を広げると、このパッケージの型検査のすべてが変わる。広げたアプリを
// 別に tsc にかけ、エラー文を見る
export const typeDiagnostics = async (source: string): Promise<string> => {
  const dir = await mkdtemp(path.join(tmpdir(), 'framework-types-'));
  try {
    await writeFile(path.join(dir, 'app.ts'), source);
    await writeFile(
      path.join(dir, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          target: 'esnext',
          module: 'esnext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          types: [],
          paths: {
            '@k8ordo/router': [
              fileURLToPath(
                new URL('../../router/src/index.ts', import.meta.url),
              ),
            ],
          },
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
      .join('\n');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
};
