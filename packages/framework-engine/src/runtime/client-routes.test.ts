import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vite-plus/test';

import { buildFixture, serveFixture } from '../../fixtures/build';
import type { BuiltFixture, ServedFixture } from '../../fixtures/build';

const ORIGIN = 'https://k8ordo.test';

const ROUTE_FILES = [
  {
    file: 'a page',
    document: '/',
    payload: '/index.rsc',
    says: '/ without a request',
  },
  {
    file: 'a not-found.tsx',
    document: '/nowhere',
    payload: '/nowhere/index.rsc',
    says: '/nowhere without a request',
  },
  {
    file: 'a layout',
    document: '/framed',
    payload: '/framed/index.rsc',
    says: '/framed without a request',
  },
  {
    file: 'a page that re-exports a Client Component',
    document: '/reexported',
    payload: '/reexported/index.rsc',
    says: '/reexported without a request',
  },
] as const;

const CARRIED = { cookie: 'session=s3cr3t', authorization: 'Bearer t0ken' };

const said = (html: string): string | undefined =>
  /<p id="handed">([^<]*)<\/p>/u.exec(html)?.[1];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('a route file that is a Client Component, under vite dev', () => {
  let served: ServedFixture | undefined;

  beforeAll(async () => {
    served = await serveFixture('client-routes', { mode: 'static' });
    // 立てたばかりの dev サーバーは最初の要求でモジュールを変換するので、その時間を
    // 1 件目のテストに入れない。React はこの報告を描画のたびに出すので、先に描いても消えない
    await (await fetch(`${served.origin}/index.rsc`)).text();
  }, 120_000);

  afterAll(async () => {
    await served?.close();
  });

  const origin = (): string => {
    if (served === undefined) throw new Error('the fixture is not served');
    return served.origin;
  };

  it.each(ROUTE_FILES)(
    'is rendered with nothing reported: $file',
    async ({ payload }) => {
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});

      // 文書ではなく payload を読む。React が報告するのは RSC の描画が props を
      // 書くときで、文書の応答は HTML の描画も通る。同じプロセスで別のビルドが
      // 先に HTML を描いていると、そこで React の開発版が複数のレンダラーを報告する
      const response = await fetch(`${origin()}${payload}`);
      await response.text();

      expect(response.headers.get('content-type')).toBe(
        'text/x-component;charset=utf-8',
      );
      expect(errors).not.toHaveBeenCalled();
    },
  );
});

describe('a route file that is a Client Component, under a build into files', () => {
  let built: BuiltFixture | undefined;

  beforeAll(async () => {
    built = await buildFixture('client-routes', { mode: 'static' });
  }, 120_000);

  afterAll(async () => {
    await built?.dispose();
  });

  it.each(ROUTE_FILES)(
    'is handed no request: $file',
    async ({ document, says }) => {
      const response = await (built as BuiltFixture).handler(
        new Request(`${ORIGIN}${document}`),
      );

      expect(said(await response.text())).toBe(says);
    },
  );
});

describe('a route file that is a Client Component, under a running server', () => {
  let built: BuiltFixture | undefined;

  beforeAll(async () => {
    // テストの下のビルドは React の開発版を束ね、開発版は Server Component が
    // 受け取った props を DevTools のために payload へ書く。ルートレイアウトの
    // request もそこに入るので、応答の本文は本番と同じビルドで読む
    vi.stubEnv('NODE_ENV', 'production');
    try {
      built = await buildFixture('client-routes', { mode: 'server' });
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

  it.each(ROUTE_FILES)(
    'is handed no request: $file',
    async ({ document, says }) => {
      expect(said(await answer(document))).toBe(says);
    },
  );

  it.each(ROUTE_FILES)(
    'leaves what the request carried out of its document: $file',
    async ({ document }) => {
      const body = await answer(document);

      expect(body).not.toContain('s3cr3t');
      expect(body).not.toContain('t0ken');
    },
  );

  it.each(ROUTE_FILES)(
    'leaves what the request carried out of its payload: $file',
    async ({ payload }) => {
      const body = await answer(payload);

      expect(body).not.toContain('s3cr3t');
      expect(body).not.toContain('t0ken');
    },
  );
});
