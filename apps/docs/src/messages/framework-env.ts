import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'アプリが読む環境変数を、`src/env.ts`にスキーマで宣言します。サーバーの変数は`env`から、公開の変数は`import.meta.env`から、どちらもスキーマが作った値として読めます。',
  en: 'Declare the environment variables the application reads in `src/env.ts`, as schemas. The server’s are read from `env` and the public ones from `import.meta.env`, both as the schema produced them.',
});

export const declareTitle = message({
  ja: 'スキーマ',
  en: 'Schemas',
});

export const declareSchemas = message({
  ja: '`server`と`client`の2つをexportします。zodの`z.object()`のように、同期で検証するStandard Schemaなら使えます。両モードで同じように書けます。',
  en: 'Export two schemas, `server` and `client`. Any Standard Schema that validates synchronously works, such as zod’s `z.object()`. Both modes read them the same way.',
});

export const declareNames = message({
  ja: 'どちらの変数かは名前で決まります。Viteの`envPrefix`（既定は`VITE_`）で始まる変数は公開の変数で、`client`に宣言します。それ以外はサーバーの変数で、`server`に宣言します。それぞれのスキーマには、自分の側の変数だけが渡ります。',
  en: 'The name decides which side a variable is on. One starting with Vite’s `envPrefix` (`VITE_` by default) is public, and goes in `client`. Any other is the server’s, and goes in `server`. Each schema is given the variables of its own side only.',
});

export const declarePrefix = message({
  ja: '`VITE_`で始まる変数を`server`に宣言すると、エラーになります。Viteがその値をブラウザにも渡すためです。',
  en: 'Declaring a variable that starts with `VITE_` in `server` is an error: Vite hands its value to the browser too, so it can never be the server’s alone.',
});

export const serverTitle = message({
  ja: 'サーバーの変数',
  en: 'Server variables',
});

export const serverValue = message({
  ja: '`env`には、`server`スキーマが作った値が入っています。`z.coerce.number()`なら数値です。読み取り専用で、型もスキーマの出力から付きます。',
  en: '`env` holds what the `server` schema produced: a number, with `z.coerce.number()`. It is read-only, and typed by the schema’s output.',
});

export const serverWhere = message({
  ja: 'ハンドラが動かすコードから読みます。ページとレイアウト、`route.ts`、Server Actionなどです。ハンドラはアプリのどのモジュールより先に環境変数を読むので、モジュールの最上位で読んでも検証した値が入っています。',
  en: 'Code the handler runs reads it: a page, a layout, a `route.ts`, a Server Action. The handler reads the environment before any module of the application, so a module’s top level sees the validated values too.',
});

export const serverRefused = message({
  ja: "`'use client'`のモジュールや、それがimportするモジュールから`@k8ordo/framework/env`をimportすると、ビルドがエラーになります。importしているモジュールを全部挙げます。`vite dev`では、そのモジュールを変換した時点でエラーになります。",
  en: "A `'use client'` module, or a module one imports, that imports `@k8ordo/framework/env` fails the build, which names every such module. Under `vite dev` the module fails as it is compiled.",
});

export const serverOutside = message({
  ja: 'ハンドラの外で`env`を読むと、`env is read where the request handler has not loaded src/env.ts`というエラーになります。`env`を読むコードは、ビルドしたハンドラを通してテストします。',
  en: 'Reading `env` outside the handler fails with `env is read where the request handler has not loaded src/env.ts`. Test code that reads it through the built handler.',
});

export const serverProps = message({
  ja: 'Client Componentに渡したpropsは、HTMLとペイロードに入ります。サーバーの変数をpropsで渡すときは、訪問者に見せてよい値だけにします。',
  en: 'Props passed to a client component end up in the HTML and the payload. Pass a server variable that way only when the visitor may see it.',
});

export const publicTitle = message({
  ja: '公開の変数',
  en: 'Public variables',
});

export const publicVite = message({
  ja: '公開の変数は、Viteの`import.meta.env`から読みます。フレームワークが`client`スキーマで検証し、スキーマが作った値で文字列を置き換えます。ブラウザでもサーバーでも、`VITE_PAGE_SIZE`は数値です。',
  en: 'Public variables are read from Vite’s `import.meta.env`. The framework validates them with the `client` schema and puts what it produced in place of each string, so `VITE_PAGE_SIZE` is a number in the browser and on the server alike.',
});

export const publicJson = message({
  ja: '値はJSONとしてビルドに書き込みます。使えるのは文字列と有限の数値、真偽値、`null`です。それらの配列やオブジェクトも使えます。`Date`などを作ると、ビルドが変数の名前を挙げてエラーになります。',
  en: 'A value is written into the build as JSON: a string, a finite number, a boolean, `null`, or an array or object of those. A schema producing anything else, such as a `Date`, fails the build naming the variable.',
});

export const publicSecret = message({
  ja: '公開の変数はバンドルに入ります。秘密の値は置かないでください。',
  en: 'A public variable is in the bundle. Never put a secret in one.',
});

export const typesTitle = message({
  ja: '型',
  en: 'Types',
});

export const typesGenerated = message({
  ja: '生成される`.k8ordo/register.gen.ts`が、`env`と`import.meta.env`にスキーマの出力の型を付けます。スキーマでないものをexportすると、このファイルで型エラーになります。生成した型が無いと、`env`から読む名前はすべて`no server schema is registered`の型エラーになります。',
  en: 'The generated `.k8ordo/register.gen.ts` types `env` and `import.meta.env` by the schemas’ output. Exporting anything that is not a schema is a type error in that file. Without the generated types, every name read from `env` is a type error saying `no server schema is registered`.',
});

export const typesStrict = message({
  ja: '`src/env.ts`があると、宣言していない公開の変数を読むのは型エラーになります。`MODE`や`DEV`などのViteの変数は、そのまま読めます。',
  en: 'With `src/env.ts` in place, reading a public variable it does not declare is a type error. Vite’s own, such as `MODE` and `DEV`, are read as before.',
});

export const typesGenerate = message({
  ja: '`k8ordo generate`は、環境変数を読まずに型を書きます。値の無いCIでも型検査できます。',
  en: '`k8ordo generate` writes the types without reading the environment, so CI type-checks without the values.',
});

export const whenTitle = message({
  ja: '読むタイミング',
  en: 'When they are read',
});

export const whenLead = message({
  ja: 'スキーマで検証するのは、値が決まったときの1回だけです。リクエストごとには読みません。',
  en: 'The schemas run once, when the values are known, never per request.',
});

export const whenList = [
  message({
    ja: '`vite dev`：起動したときに、`.env`ファイルも含めて読みます。スキーマに合わなくてもサーバーは止まらず、すべてのリクエストに理由を`500`で返します。',
    en: '`vite dev`: as it starts, `.env` files included. When the values do not satisfy the schemas the server keeps running, and answers every request with a `500` saying why.',
  }),
  message({
    ja: 'staticモード：ビルドのときに、`.env`ファイルも含めて両方を読みます。合わない変数があれば、ビルドがその名前を挙げて止まります。',
    en: 'Static mode: both at build time, `.env` files included. A variable that does not satisfy its schema stops the build, which names it.',
  }),
  message({
    ja: 'serverモード：公開の変数はビルドのときに読みます。サーバーの変数は、デプロイ先でハンドラを読み込むときに`process.env`から読みます。本番では`.env`ファイルを読みません。',
    en: 'Server mode: the public variables at build time. The server’s are read from `process.env` as the handler loads where it is deployed. No `.env` file is read in production.',
  }),
] as const;

export const whenEnvFile = message({
  ja: '本番で`.env`ファイルを使うときは、Node.jsの`--env-file`で`process.env`に読み込みます。',
  en: 'To use a `.env` file in production, load it into `process.env` with Node.js’s `--env-file`.',
});

export const whenStart = message({
  ja: 'サーバーの変数がスキーマに合わないと、ハンドラは読み込めません。`node dist/server.js`は変数の名前を挙げて、終了コード1で止まります。',
  en: 'When the server’s variables do not satisfy the schema, the handler does not load: `node dist/server.js` exits with `1`, naming each variable.',
});

export const whenRuntimes = message({
  ja: 'Cloudflare Workersでは、`nodejs_compat`と2025-04-01以降の互換日付で`process.env`に値が入ります。Denoでは、スキーマが読む名前を`--allow-env`で許します。',
  en: 'On Cloudflare Workers, `process.env` holds the Worker’s variables under `nodejs_compat` with a compatibility date of 2025-04-01 or later. Under Deno, allow the names the schema reads with `--allow-env`.',
});

export const whenDeploy = message({
  ja: 'ハンドラをほかのランタイムで動かす方法は、',
  en: 'Running the handler on another runtime is covered in ',
});

export const whenDeployTail = message({
  ja: 'を見てください。',
  en: '.',
});

export const whenNoValue = message({
  ja: 'エラーのメッセージに値は入りません。スキーマのメッセージが値を引用しているときは、そのメッセージを出しません。',
  en: 'No error message carries a value. A schema’s message that quotes the value it refused is left out.',
});
