export const ENV_MODULE = 'src/env.ts';

type PathSegment = PropertyKey | { readonly key: PropertyKey };

type Issue = {
  readonly message: string;
  readonly path?: readonly PathSegment[] | undefined;
};

type StandardResult =
  | { readonly value: unknown; readonly issues?: undefined }
  | { readonly issues: readonly Issue[] };

// 非同期の検証は受けない。環境は設定や handler の読み込みの途中で読むので、
// 待てる場所が無い
type EnvSchema = {
  readonly '~standard': {
    readonly validate: (
      value: unknown,
    ) => StandardResult | Promise<StandardResult>;
  };
};

export type EnvSide = 'server' | 'client';

export type EnvSource = Readonly<Record<string, string | undefined>>;

export type EnvRead =
  | { readonly values: Readonly<Record<string, unknown>> }
  | { readonly problem: string };

const isSchema = (value: unknown): value is EnvSchema =>
  typeof value === 'object' &&
  value !== null &&
  '~standard' in value &&
  typeof value['~standard'] === 'object' &&
  value['~standard'] !== null &&
  'validate' in value['~standard'] &&
  typeof value['~standard'].validate === 'function';

const kindOf = (value: unknown): string => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'an array';
  return typeof value === 'object' ? 'an object' : `a ${typeof value}`;
};

const keyOf = (segment: PathSegment): string =>
  String(typeof segment === 'object' ? segment.key : segment);

const isPublic = (name: string, envPrefix: readonly string[]): boolean =>
  envPrefix.some((prefix) => name.startsWith(prefix));

const prefixes = (envPrefix: readonly string[]): string =>
  envPrefix.join(' or ');

// 名前が側を決める。Vite は envPrefix で始まる変数をブラウザにも渡すので、
// それを server に置くと秘密のつもりの値が公開され、始まらない名前を client に
// 置くと公開のつもりの値を Vite は読まない
const misplaced = (
  side: EnvSide,
  name: string,
  envPrefix: readonly string[],
): string | null => {
  if (side === 'server' && isPublic(name, envPrefix)) {
    return `starts with envPrefix (${prefixes(envPrefix)}), which makes it public — declare it in client and read it as import.meta.env.${name}`;
  }
  if (side === 'client' && !isPublic(name, envPrefix)) {
    return `does not start with envPrefix (${prefixes(envPrefix)}), which a variable the browser reads is named with — rename it, or declare it in server`;
  }
  return null;
};

// 環境を写したり列挙したりせず、スキーマが尋ねた名前だけを読ませる。Deno は
// 許した名前のほかを読むと、列挙も含めて拒む
const sideOf = (
  side: EnvSide,
  source: EnvSource,
  envPrefix: readonly string[],
): EnvSource => {
  // constructor のような継承したメンバーは変数ではないので、隠さない
  const hidden = (name: string | symbol): boolean =>
    typeof name === 'string' &&
    !(name in Object.prototype) &&
    isPublic(name, envPrefix) !== (side === 'client');
  return new Proxy(source, {
    get: (target, name) =>
      typeof name === 'string' && !hidden(name) ? target[name] : undefined,
    has: (target, name) => !hidden(name) && Reflect.has(target, name),
    ownKeys: (target) =>
      Reflect.ownKeys(target).filter((name) => !hidden(name)),
    getOwnPropertyDescriptor: (target, name) =>
      hidden(name) ? undefined : Reflect.getOwnPropertyDescriptor(target, name),
  });
};

const lineOf = (
  side: EnvSide,
  issue: Issue,
  source: EnvSource,
  envPrefix: readonly string[],
): string => {
  const [first] = issue.path ?? [];
  if (first === undefined) return `  ${issue.message}`;
  const name = keyOf(first);
  const value = source[name];
  // メッセージはスキーマのライブラリのもので、拒んだ値を引用するものがある。
  // 環境の値は秘密でありうり、メッセージはビルドのログに残るので、その変数の
  // 値を含むメッセージは出さない
  const quotes =
    value !== undefined && value !== '' && issue.message.includes(value);
  return `  ${(issue.path ?? []).map(keyOf).join('.')}: ${
    misplaced(side, name, envPrefix) ??
    (quotes
      ? 'refused — the schema’s message quotes the value, so it is left out'
      : issue.message)
  }`;
};

/**
 * Runs the `side` schema `src/env.ts` exports over the variables of `source`
 * on that side — the ones `envPrefix` names for `client`, the rest for
 * `server` — and words what it refused without a value of the environment
 * in it.
 */
export const readEnv = (
  side: EnvSide,
  schema: unknown,
  source: EnvSource,
  envPrefix: readonly string[],
): EnvRead => {
  if (!isSchema(schema)) {
    return {
      problem: `${ENV_MODULE} exports ${side}, which is not a schema — it takes one in the shape Standard Schema describes, as zod’s z.object() is`,
    };
  }
  const given = sideOf(side, source, envPrefix);
  const result = schema['~standard'].validate(given);
  if (result instanceof Promise) {
    return {
      problem: `the ${side} schema ${ENV_MODULE} exports validates asynchronously, and the environment is read before anything could wait for it`,
    };
  }
  if (result.issues !== undefined) {
    return {
      problem: `the environment does not satisfy the ${side} schema ${ENV_MODULE} exports:\n${result.issues
        .map((issue) => lineOf(side, issue, given, envPrefix))
        .join('\n')}`,
    };
  }
  const { value } = result;
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return {
      problem: `the ${side} schema ${ENV_MODULE} exports has to produce an object, a property per variable, and produced ${kindOf(value)}`,
    };
  }
  const wrongSide = Object.keys(value).flatMap((name) => {
    const reason = misplaced(side, name, envPrefix);
    return reason === null ? [] : [`  ${name}: ${reason}`];
  });
  if (wrongSide.length > 0) {
    return {
      problem: `the ${side} schema ${ENV_MODULE} exports produces a variable of the other side:\n${wrongSide.join('\n')}`,
    };
  }
  return { values: value as Readonly<Record<string, unknown>> };
};
