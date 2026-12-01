/**
 * `@k8ordo/framework/env`: the server's environment, read against the
 * `server` schema `src/env.ts` exports as the request handler loads — what
 * that schema produced, not the strings the environment held. The framework
 * points that entry at this file in the runtime it copies, as it does
 * `./server`, so the module the handler fills is the one an application
 * imports. Only code the handler runs reads it: a module the browser loads
 * importing it is refused, and the public variables are Vite's
 * `import.meta.env`, which the `client` schema types and checks.
 */
import { envValues } from './env-store';

/**
 * Merged once, so `env` knows what the `server` schema produces.
 * `@k8ordo/framework` generates it into `.k8ordo/register.gen.ts`.
 *
 * The one `interface` here, kept so because it exists to be merged (see the
 * repository's conventions).
 */
// oxlint-disable-next-line typescript/consistent-type-definitions, typescript/no-empty-object-type -- augmentation needs a merge-open interface
export interface Register {}

/** What `env` holds once `Register` is merged; nothing before. */
export type Env = Register extends { env: infer Values extends object }
  ? Readonly<Values>
  : // 登録が無ければ、読める名前は 1 つも無い。どの名前を読んでも型エラーにする
    // oxlint-disable-next-line typescript/no-generated-empty-object-type -- 空であることが意図
    Readonly<Record<never, never>>;

// 値は handler が読み込まれたときに決まり、export した束縛は差し替えられない。
// 読まれるたびに今の値を引き、決まる前に読まれたら黙って undefined を返さずに投げる
const reading: ProxyHandler<object> = {
  get: (_, name) => (typeof name === 'symbol' ? undefined : envValues()[name]),
  has: (_, name) => name in envValues(),
  ownKeys: () => Reflect.ownKeys(envValues()),
  getOwnPropertyDescriptor: (_, name) => {
    const descriptor = Reflect.getOwnPropertyDescriptor(envValues(), name);
    // 実体に無いプロパティを設定不能と言うと、Proxy の不変条件で投げられる
    return descriptor === undefined
      ? undefined
      : { ...descriptor, configurable: true, writable: false };
  },
  set: () => false,
  defineProperty: () => false,
  deleteProperty: () => false,
};

/**
 * The server's environment: what the `server` schema in `src/env.ts`
 * produced. Reading it throws where the request handler has not read the
 * environment (a module evaluated on its own, as a test may), and under
 * `vite dev` while the environment does not satisfy the schema.
 */
export const env = new Proxy({}, reading) as Env;
