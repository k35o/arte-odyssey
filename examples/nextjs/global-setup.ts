import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

export default function setup(): void {
  const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
  execFileSync(process.execPath, [next, 'build', '--turbopack'], {
    cwd: import.meta.dirname,
    stdio: 'pipe',
    // vitest が置く NODE_ENV=test を子プロセスのビルドも継ぎ、React の開発版を積む
    env: { ...process.env, NODE_ENV: 'production' },
  });
}
