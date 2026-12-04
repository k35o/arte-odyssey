import { afterAll, beforeAll, describe, expect, it, vi } from 'vite-plus/test';

import { buildFixture } from '../../fixtures/build';
import type { BuiltFixture } from '../../fixtures/build';

const ORIGIN = 'https://k8ordo.test';

const CARRIED = {
  cookie: 'session=s3cr3t; k8ordo-state.density=compact',
};

const shown = (html: string, id: string): string | undefined =>
  new RegExp(`<p id="${id}">([^<]*)</p>`, 'u').exec(html)?.[1];

describe("a state's first render, under a running server", () => {
  let built: BuiltFixture | undefined;

  beforeAll(async () => {
    // テストの下のビルドは React の開発版を束ね、開発版は Server Component が
    // 受け取った props を DevTools のために payload へ書く。応答の本文は本番と
    // 同じビルドで読む
    vi.stubEnv('NODE_ENV', 'production');
    try {
      built = await buildFixture('request-seed', { mode: 'server' });
    } finally {
      vi.unstubAllEnvs();
    }
  }, 120_000);

  afterAll(async () => {
    await built?.dispose();
  });

  const answer = async (pathname: string): Promise<string> => {
    const response = await (built as BuiltFixture).handler(
      new Request(`${ORIGIN}${pathname}`, { headers: CARRIED }),
    );
    return response.text();
  };

  it("is seeded with the request's search and the cookies a state wrote", async () => {
    const html = await answer('/?q=shoes&tags=a&tags=b');

    expect(shown(html, 'search')).toBe('q=shoes&amp;tags=a&amp;tags=b');
    expect(shown(html, 'cookies')).toBe('k8ordo-state.density=compact');
  });

  it('leaves every other cookie out of the document and the payload', async () => {
    expect(await answer('/?q=shoes')).not.toContain('s3cr3t');
    expect(await answer('/index.rsc?q=shoes')).not.toContain('s3cr3t');
  });
});

describe("a state's first render, under a build into files", () => {
  let built: BuiltFixture | undefined;

  beforeAll(async () => {
    built = await buildFixture('request-seed', { mode: 'static' });
  }, 120_000);

  afterAll(async () => {
    await built?.dispose();
  });

  it('is seeded with nothing, since a file has no request', async () => {
    const response = await (built as BuiltFixture).handler(
      new Request(`${ORIGIN}/`),
    );
    const html = await response.text();

    expect(shown(html, 'search')).toBe('no search');
    expect(shown(html, 'cookies')).toBe('no cookies');
  });
});
