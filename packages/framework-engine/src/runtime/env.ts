/**
 * `@k8ordo/framework/env`: the server's environment, read against the
 * `server` declaration `src/env.ts` exports as the request handler loads —
 * what that declaration read, not the strings the environment held. The framework
 * points that entry at this file in the runtime it copies, as it does
 * `./server`, so the module the handler fills is the one an application
 * imports. Only code the handler runs reads it: a module the browser loads
 * importing it is refused, and the public variables are Vite's
 * `import.meta.env`, which the `client` declaration types and checks.
 */
import { envValues } from './env-store';

/**
 * Merged once, so `env` knows what the `server` declaration reads.
 * `@k8ordo/framework` generates it into `.k8ordo/register.gen.ts`.
 *
 * The one `interface` here, kept so because it exists to be merged (see the
 * repository's conventions).
 */
// oxlint-disable-next-line typescript/consistent-type-definitions, typescript/no-empty-object-type -- augmentation needs a merge-open interface
export interface Register {}

// キーを never でなく理由の文にするのは、読んだ名前の型エラーにその理由を
// 載せるため。Record<never, never> では「{} に無い」としか出ない
type Unregistered =
  '@k8ordo/framework/env: no server declaration is registered; export server from src/env.ts, generate .k8ordo/ and include it in tsconfig';

/**
 * What `env` holds once `Register` is merged. Before, it holds no name: any
 * name read from it is a type error that names the cause.
 */
export type Env = Register extends { env: infer Values extends object }
  ? Readonly<Values>
  : Readonly<Record<Unregistered, never>>;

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
 * The server's environment: what the `server` declaration in `src/env.ts`
 * produced. Reading it throws where the request handler has not read the
 * environment (a module evaluated on its own, as a test may), and under
 * `vite dev` while the environment does not satisfy the declaration.
 */
export const env = new Proxy({}, reading) as Env;
