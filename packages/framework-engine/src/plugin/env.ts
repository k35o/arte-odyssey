import path from 'node:path';

import { envSourcesSlot } from '@k8ordo/contracts';
import { loadEnv, resolveEnvPrefix, runnerImport } from 'vite';
import type { UserConfig } from 'vite';

import { envModuleOf } from '../generate/write';
import { FRAMEWORK } from '../host';
import { ENV_MODULE, readEnv } from '../runtime/env-schema';
import type { EnvSource } from '../runtime/env-schema';

export const ENV_ENTRY = `${FRAMEWORK}/env`;

// vite dev と静的ビルドでは、handler は設定を読んだのと同じプロセスで動く。
// .env の値をコードに書き込まず、ここを通して渡す。dev サーバーは 1 プロセスに
// いくつも立ちうるので、root ごとに分ける
const SOURCES = envSourcesSlot<Map<string, EnvSource>>();

const sources = (): Map<string, EnvSource> => {
  const existing = SOURCES.get();
  if (existing !== undefined) return existing;
  const created = new Map<string, EnvSource>();
  SOURCES.set(created);
  return created;
};

const envDirOf = (root: string, config: UserConfig): string | false => {
  if (config.envDir === false) return false;
  return config.envDir === undefined ? root : path.resolve(root, config.envDir);
};

export type PublicEnv = {
  readonly define: Readonly<Record<string, string>>;
  readonly problem: string | null;
};

const NO_PUBLIC_ENV: PublicEnv = { define: {}, problem: null };

/**
 * Reads the public variables Vite would read for `mode` through the
 * `client` declaration `src/env.ts` exports, and turns what it read into
 * `define` entries: `import.meta.env.VITE_PAGE_SIZE` is then the number the
 * declaration read from the string, in every environment, under `vite dev`
 * and in a build.
 * A refusal comes back as `problem` rather than thrown, for the plugin to
 * say where it applies — `k8ordo generate` writes types and runs nothing.
 */
export const publicEnv = async (
  root: string,
  config: UserConfig,
  mode: string,
): Promise<PublicEnv> => {
  const found = await envModuleOf(root);
  if (found === null || !found.client) return NO_PUBLIC_ENV;
  const envPrefix = resolveEnvPrefix(config);
  let declaration: unknown;
  try {
    ({
      module: { client: declaration },
    } = await runnerImport<{ client?: unknown }>(found.module, {
      root,
      logLevel: 'silent',
    }));
  } catch (error) {
    return {
      define: {},
      problem: `${ENV_MODULE} could not be loaded: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
  const read = readEnv(
    'client',
    declaration,
    loadEnv(mode, envDirOf(root, config), envPrefix),
    envPrefix,
  );
  if ('problem' in read) return { define: {}, problem: read.problem };
  return {
    define: Object.fromEntries(
      Object.entries(read.values).map(([name, value]) => [
        `import.meta.env.${name}`,
        value === undefined ? 'undefined' : JSON.stringify(value),
      ]),
    ),
    problem: null,
  };
};

/**
 * Hands the handler `vite dev` and a static build run in this process the
 * whole environment Vite reads for `mode`, `.env` files included. A server
 * build reads `process.env` where it runs, and nothing else.
 */
export const publishEnvSource = (
  root: string,
  mode: string,
  envDir: string | false,
): void => {
  sources().set(root, loadEnv(mode, envDir, ''));
};

export type EnvModuleSource = {
  readonly root: string;
  /** Absolute path of the runtime module that holds the environment. */
  readonly store: string;
  /** Absolute path of `src/env.ts` when it exports `server`. */
  readonly serverModule: string | null;
  readonly envPrefix: readonly string[];
  readonly clientProblem: string | null;
  /**
   * Whether the handler reads what {@link publishEnvSource} handed it, where
   * this process handed it anything, rather than `process.env` alone.
   */
  readonly published: boolean;
  readonly lenient: boolean;
};

/**
 * `virtual:k8ordo/env`, which the RSC entry imports before anything of the
 * application: it reads the environment as the handler loads, and exports
 * what the handler answers every request with while it stands.
 */
export const envModuleSource = (options: EnvModuleSource): string =>
  [
    `import { settleEnv } from ${JSON.stringify(options.store)};`,
    ...(options.serverModule === null
      ? []
      : [`import { server } from ${JSON.stringify(options.serverModule)};`]),
    '',
    'export const envProblem = settleEnv({',
    ...(options.serverModule === null ? [] : ['  server,']),
    // 静的ビルドの handler はビルドの外でも呼ばれうる（テストが組み上がった
    // ものを読むなど）。そこには渡した環境が無いので、サーバーと同じく process.env を読む
    `  source: ${
      options.published
        ? `globalThis[Symbol.for(${JSON.stringify(SOURCES.key.description)})]?.get(${JSON.stringify(options.root)}) ?? process.env`
        : 'process.env'
    },`,
    `  envPrefix: ${JSON.stringify(options.envPrefix)},`,
    `  clientProblem: ${JSON.stringify(options.clientProblem)},`,
    `  lenient: ${String(options.lenient)},`,
    '});',
    '',
  ].join('\n');

/**
 * What the browser loads cannot hold the server's environment, and the HTML
 * render of a client component runs where the handler never read it. Named
 * every importer at once, as the static build's refusals do.
 */
export const envImportRefusal = (files: readonly string[]): string =>
  `${ENV_ENTRY}: it holds the server's environment, and a module the browser loads cannot read it — ${files.length === 1 ? 'this is one, and imports' : 'these are, and import'} it:\n${files
    .map((file) => `  ${file}`)
    .join(
      '\n',
    )}\npass what a client component needs as a prop, or declare a public variable in the client declaration ${ENV_MODULE} exports and read it as import.meta.env`;
