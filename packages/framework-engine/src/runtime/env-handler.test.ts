import { readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterEach, describe, expect, it, vi } from 'vite-plus/test';

import { buildFixture, serveFixture } from '../../fixtures/build';

const root = fileURLToPath(new URL('../../fixtures/env/', import.meta.url));

const page = async (answer: Response): Promise<string> => {
  expect(answer.status).toBe(200);
  return answer.text();
};

const filesBelow = async (dir: string): Promise<string[]> =>
  (await readdir(dir, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('a server build', () => {
  it('reads the server environment where it runs, and holds the public variables as the client declaration read them', async () => {
    vi.stubEnv('GREETING', 'from the host');
    const built = await buildFixture('env');
    try {
      const html = await page(
        await built.handler(new Request('https://k8ordo.test/')),
      );
      expect(html).toContain('<p id="greeting">from the host</p>');
      expect(html).toContain('<p id="server-page-size">number 20</p>');
      expect(html).toContain('<p id="client-page-size">number 20</p>');
    } finally {
      await built.dispose();
    }
  }, 120_000);

  it('writes no value of the server environment into the build', async () => {
    vi.stubEnv('GREETING', 'from the host');
    const built = await buildFixture('env');
    try {
      const texts = await Promise.all(
        (await filesBelow(built.out)).map((file) => readFile(file, 'utf8')),
      );
      expect(texts.filter((text) => text.includes('from .env'))).toHaveLength(
        0,
      );
      expect(
        texts.filter((text) => text.includes('from the host')),
      ).toHaveLength(0);
    } finally {
      await built.dispose();
    }
  }, 120_000);

  it('stops, naming the variable and not its value, when the public environment does not satisfy the client declaration', async () => {
    vi.stubEnv('VITE_PAGE_SIZE', 'twenty');
    const failed = buildFixture('env');
    await expect(failed).rejects.toThrow(
      'the environment does not satisfy the client declaration src/env.ts exports:\n  VITE_PAGE_SIZE: is not a number',
    );
    await rm(path.join(root, 'dist'), { recursive: true, force: true });
  }, 120_000);
});

describe('a static build', () => {
  it('reads the server environment, .env files included, as it writes the pages', async () => {
    const built = await buildFixture('env', { mode: 'static' });
    try {
      const html = await page(
        await built.handler(new Request('https://k8ordo.test/')),
      );
      expect(html).toContain('<p id="greeting">from .env</p>');
      expect(html).toContain('<p id="server-page-size">number 20</p>');
    } finally {
      await built.dispose();
    }
  }, 120_000);
});

describe('vite dev', () => {
  it('reads the environment, .env files included', async () => {
    const served = await serveFixture('env', { mode: 'server' });
    try {
      const html = await page(await fetch(`${served.origin}/`));
      expect(html).toContain('<p id="greeting">from .env</p>');
      expect(html).toContain('<p id="server-page-size">number 20</p>');
      expect(html).toContain('<p id="client-page-size">number 20</p>');
    } finally {
      await served.close();
    }
  }, 120_000);

  it('keeps running while the environment does not satisfy src/env.ts, answering every request with why', async () => {
    vi.stubEnv('VITE_PAGE_SIZE', 'twenty');
    const served = await serveFixture('env', { mode: 'server' });
    try {
      for (const pathname of ['/', '/somewhere']) {
        const answer = await fetch(`${served.origin}${pathname}`);
        expect(answer.status).toBe(500);
        const body = await answer.text();
        expect(body).toBe(
          'the environment does not satisfy the client declaration src/env.ts exports:\n  VITE_PAGE_SIZE: is not a number',
        );
      }
    } finally {
      await served.close();
    }
  }, 120_000);
});
