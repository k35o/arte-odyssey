import { spawn } from 'node:child_process';
import type { ChildProcess } from 'node:child_process';
import { request } from 'node:http';
import { createServer } from 'node:https';
import type { Server } from 'node:https';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import path from 'node:path';

import { colorSchemeState } from '@k8ordo/color-scheme';
import { getCertificate } from '@vitejs/plugin-basic-ssl';
import { chromium, firefox, webkit } from 'playwright';
import type {
  Browser,
  BrowserContext,
  BrowserContextOptions,
  Page,
} from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vite-plus/test';

import { densityState } from './state';

const root = path.resolve(import.meta.dirname, '..');

const browserTypes = [chromium, firefox, webkit]
  .filter(
    (type) =>
      process.env.TEST_BROWSER === undefined ||
      process.env.TEST_BROWSER === type.name(),
  )
  .map((type) => ({ name: type.name(), type }));

const startNext = (): Promise<{ next: ChildProcess; port: number }> =>
  new Promise((resolve, reject) => {
    const bin = createRequire(import.meta.url).resolve('next/dist/bin/next');
    const next = spawn(
      process.execPath,
      [bin, 'start', '--port', '0', '--hostname', '127.0.0.1'],
      {
        cwd: root,
        env: { ...process.env, NODE_ENV: 'production' },
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );
    let output = '';
    const read = (chunk: Buffer): void => {
      output += String(chunk);
      const port = /Local:\s+http:\/\/[^:\s]+:(\d+)/.exec(output)?.[1];
      if (port !== undefined) resolve({ next, port: Number(port) });
    };
    next.stdout.on('data', read);
    next.stderr.on('data', read);
    next.on('exit', (code) => {
      reject(new Error(`next start exited with ${String(code)}: ${output}`));
    });
  });

// Cookie Store API が書く Cookie には必ず Secure が付き、WebKit は http の
// localhost でもそれを捨てる。`next start` は HTTPS を話さないので、前に置く
const startHttps = async (port: number): Promise<Server> => {
  const pem = await getCertificate(
    path.join(root, 'node_modules', '.cache', 'basic-ssl'),
  );
  const server = createServer({ key: pem, cert: pem }, (incoming, outgoing) => {
    const upstream = request(
      {
        host: '127.0.0.1',
        port,
        method: incoming.method,
        path: incoming.url,
        headers: incoming.headers,
      },
      (response) => {
        outgoing.writeHead(response.statusCode ?? 502, response.headers);
        response.pipe(outgoing);
      },
    );
    incoming.pipe(upstream);
  });
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  return server;
};

let next: ChildProcess;
let https: Server;
let origin: string;

beforeAll(async () => {
  const started = await startNext();
  next = started.next;
  https = await startHttps(started.port);
  origin = `https://127.0.0.1:${String((https.address() as AddressInfo).port)}`;
});

afterAll(async () => {
  await new Promise((resolve) => {
    https.close(resolve);
  });
  next.kill();
});

// ColorSchemeProvider はシステムの配色に従い、hydrate を終えた後の effect で
// <html> の dark を書く。配色を dark にして戻すと、ページが hydrate を終えたことが分かる
const hydrated = async (page: Page): Promise<void> => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page
    .locator('html.dark')
    .waitFor({ state: 'attached', timeout: 10_000 });
  await page.emulateMedia({ colorScheme: 'light' });
  await page
    .locator('html:not(.dark)')
    .waitFor({ state: 'attached', timeout: 10_000 });
};

const errorsOf = (page: Page): string[] => {
  const errors: string[] = [];
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
};

describe.each(browserTypes)('the Next.js application in $name', ({ type }) => {
  let browser: Browser;

  const newContext = (
    options: BrowserContextOptions = {},
  ): Promise<BrowserContext> =>
    browser.newContext({
      ignoreHTTPSErrors: true,
      colorScheme: 'light',
      ...options,
    });

  beforeAll(async () => {
    browser = await type.launch();
    // Firefox はウィンドウ無しで起動し、立ち上げの残りと最初のページの読み込みを
    // 最初に開くページが払う。それがどれかのテストの持ち時間に入らないよう、ここで払う
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(origin);
    await context.close();
  });

  afterAll(async () => {
    await browser.close();
  });

  it.each(['/', '/preferences', '/products', '/contact', '/effects'])(
    'hydrates %s without an error',
    async (pathname) => {
      const context = await newContext();
      const page = await context.newPage();
      const errors = errorsOf(page);
      await page.goto(`${origin}${pathname}`);
      await hydrated(page);
      expect(errors).toStrictEqual([]);
      await context.close();
    },
  );

  it('draws ui from a Server Component, its built-in text in the locale set’s default, before JavaScript runs', async () => {
    const context = await newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(origin);
    expect(await page.locator('html').getAttribute('lang')).toBe('ja');
    await page.getByRole('heading', { name: 'k8ordo × Next.js' }).waitFor();
    expect(await page.getByRole('status').textContent()).toContain('成功');
    await context.close();
  });

  it('opens a toast under ToastProvider, its region named in the locale the browser defined', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(origin);
    await hydrated(page);
    await page.getByRole('button', { name: '通知を出す' }).click();
    expect(
      await page.getByRole('region', { name: '通知' }).textContent(),
    ).toContain('保存しました');
    await context.close();
  });

  it('puts dark on <html> from the inline script, before the application’s scripts load', async () => {
    const context = await newContext();
    await context.addInitScript(
      ([key, row]) => {
        localStorage.setItem(key, row);
      },
      [colorSchemeState.storageKey, JSON.stringify({ preference: 'dark' })],
    );
    await context.route('**/_next/static/**/*.js', (route) => route.abort());
    const page = await context.newPage();
    await page.goto(origin);
    expect(await page.locator('html').getAttribute('class')).toContain('dark');
    await context.close();
  });

  it('keeps the colour scheme a visitor chose across a reload', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(origin);
    await hydrated(page);
    await page.getByRole('button', { name: 'ダークにする' }).click();
    await page.getByRole('button', { name: 'ライトにする' }).waitFor();
    await page.reload();
    await page.getByRole('button', { name: 'ライトにする' }).waitFor();
    expect(await page.locator('html').getAttribute('class')).toContain('dark');
    await context.close();
  });

  it('keeps a local state across a reload', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/preferences`);
    await hydrated(page);
    const visits = page.getByTestId('visits');
    await page.getByRole('button', { name: '数える' }).click();
    await page.getByRole('button', { name: '数える' }).click();
    await expect.poll(() => visits.textContent()).toBe('2回数えました');
    await page.reload();
    await expect.poll(() => visits.textContent()).toBe('2回数えました');
    await context.close();
  });

  it('renders on the server the cookie state the browser wrote', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/preferences`);
    await hydrated(page);
    await page.getByRole('button', { name: '表示の密度を切り替える' }).click();
    await page.getByTestId('density').getByText('詰めて表示').waitFor();
    await expect
      .poll(async () => (await context.cookies()).map((cookie) => cookie.name))
      .toContain(densityState.cookieName);

    const html = await (
      await context.request.get(`${origin}/preferences`)
    ).text();
    expect(/<p data-testid="density">([^<]*)<\/p>/.exec(html)?.[1]).toBe(
      '詰めて表示',
    );
    await context.close();
  });

  it('writes the cookie state from a Server Action a form posts without JavaScript', async () => {
    const context = await newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${origin}/preferences`);
    const density = page.getByTestId('density');
    expect(await density.textContent()).toBe('ゆったり表示');
    await page
      .getByRole('button', { name: 'サーバーで詰めて表示にする' })
      .click();
    await expect.poll(() => density.textContent()).toBe('詰めて表示');
    await context.close();
  });

  it('reads the page state from the search on the server, and a GET form writes it without JavaScript', async () => {
    const context = await newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${origin}/products?q=lamp`);
    expect(await page.getByTestId('searching').textContent()).toBe(
      '「lamp」で絞り込み中',
    );
    expect(
      await page
        .getByTestId('products')
        .getByRole('listitem')
        .allTextContents(),
    ).toStrictEqual(['desk lamp', 'floor lamp']);

    await page.getByRole('textbox', { name: 'キーワード' }).fill('');
    await page.getByText('在庫ありだけ').click();
    await page.getByRole('button', { name: '絞り込む' }).click();
    await page.waitForURL(/inStock=true/);
    expect(
      await page
        .getByTestId('products')
        .getByRole('listitem')
        .allTextContents(),
    ).toStrictEqual(['desk lamp', 'chair']);
    await context.close();
  });

  it('follows a Link to the page state’s canonical href without loading the document again', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/products`);
    await hydrated(page);
    await page.evaluate(() => {
      Object.assign(window, { stayed: true });
    });

    await page.getByRole('link', { name: '在庫ありを見る' }).click();

    await page.waitForURL(`${origin}/products?inStock=true`);
    await expect
      .poll(() =>
        page.getByTestId('products').getByRole('listitem').allTextContents(),
      )
      .toStrictEqual(['desk lamp', 'chair']);
    expect(
      await page.getByRole('checkbox', { name: '在庫ありだけ' }).isChecked(),
    ).toBe(true);
    expect(await page.evaluate(() => 'stayed' in window)).toBe(true);
    await context.close();
  });

  it('reads an address the browser lets through by the same rule on the server, when the form posts without JavaScript', async () => {
    const context = await newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${origin}/contact`);
    await page.getByRole('textbox', { name: '名前' }).fill('k8o');
    // ブラウザの type="email" が通す形は、parseForm も同じ規則で受け付ける
    await page.getByRole('textbox', { name: 'メールアドレス' }).fill('k8o@k8o');
    await page.getByRole('textbox', { name: '本文' }).fill('hello');
    await page.getByRole('button', { name: '送る' }).click();
    await expect
      .poll(() => page.getByText('お問い合わせを受け付けました').count())
      .toBe(1);
    await context.close();
  });

  it('checks the form in the browser with the messages formFields derived, and accepts it through the Server Action', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/contact`);
    await hydrated(page);
    const methods: string[] = [];
    page.on('request', (sent) => {
      methods.push(sent.method());
    });
    await page.getByRole('button', { name: '送る' }).click();
    await expect
      .poll(() => page.getByText('名前を入力してください').count())
      .toBe(1);
    expect(methods).not.toContain('POST');

    await page.getByRole('textbox', { name: '名前' }).fill('k8o');
    await page
      .getByRole('textbox', { name: 'メールアドレス' })
      .fill('k8o@example.com');
    await page.getByRole('textbox', { name: '本文' }).fill('hello');
    await page.getByRole('button', { name: '送る' }).click();
    await expect
      .poll(() => page.getByText('お問い合わせを受け付けました').count())
      .toBe(1);
    expect(methods.filter((method) => method === 'POST')).toHaveLength(1);
    await context.close();
  });

  it('writes useOnline’s server value into the HTML before JavaScript runs', async () => {
    const context = await newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${origin}/effects`);
    expect(await page.getByTestId('connection').textContent()).toBe(
      'オンライン',
    );
    await context.close();
  });

  it('follows the browser going offline and back online', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/effects`);
    await hydrated(page);
    const connection = page.getByTestId('connection');

    await context.setOffline(true);
    await expect.poll(() => connection.textContent()).toBe('オフライン');
    await context.setOffline(false);
    await expect.poll(() => connection.textContent()).toBe('オンライン');
    await context.close();
  });

  it('calls the window’s keydown handler from a Client Component', async () => {
    const context = await newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/effects`);
    await hydrated(page);

    await page.keyboard.press('k');

    await expect
      .poll(() => page.getByTestId('last-key').textContent())
      .toBe('最後に押したキー：k');
    await context.close();
  });

  it('lets a Server Component import the module that defines a resource', async () => {
    const context = await newContext();
    const html = await (await context.request.get(`${origin}/effects`)).text();

    expect(html).toContain(
      '<link rel="preload" href="/api/greeting?name=k8o" as="fetch" crossorigin=""/>',
    );
    await context.close();
  });

  it('leaves a resource to the browser: the server’s HTML holds the fallback, and the browser loads it', async () => {
    const context = await newContext();
    const html = await (await context.request.get(`${origin}/effects`)).text();
    expect(/<p data-testid="greeting">([^<]*)<\/p>/.exec(html)?.[1]).toBe(
      '読み込み中',
    );

    const page = await context.newPage();
    const errors = errorsOf(page);
    await page.goto(`${origin}/effects`);
    await hydrated(page);

    await expect
      .poll(() => page.getByTestId('greeting').textContent())
      .toBe('hello, k8o');
    expect(errors).toStrictEqual([]);
    await context.close();
  });
});
