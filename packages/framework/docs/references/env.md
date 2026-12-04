# Environment variables

`src/env.ts` declares what the application reads from its environment, in
either mode. It exports up to two declarations, each
`field.object({ … })` with `field` from `@k8ordo/field`:

```ts
// src/env.ts
import { field } from '@k8ordo/field';

// Read only by code the request handler runs.
export const server = field.object({
  DATABASE_URL: field.url({ required: true }),
  SESSION_SECRET: field.string({ required: true, minLength: 32 }),
  POOL_SIZE: field.integer({ min: 1, default: 10 }),
});

// Public: in every environment, the browser's included.
export const client = field.object({
  VITE_PAGE_SIZE: field.integer({ min: 1, default: 20 }),
});
```

A variable holds one string, which each builder reads as its kind, with the
constraints a route's params take
([Parameters](params.md#parameters-with-a-declaration)): a text kind
(`string`, `email`, `url`, `tel`) the string, `number` and `integer` a
number, `boolean` only `true` or `false`, `enum` one of its values, and
`date`, `time` and `datetime` the string in their format. An unset variable
is absent, and so is an empty one of any kind but text: it reads as its
`default`, is refused when `required`, and is otherwise the kind's empty
value — `''` for text, `false` for a boolean, `undefined` for the rest. A
text kind reads an empty variable as `''`, which only `required` refuses.
A `list` or an `object` (a variable holds one string), `field.password()` and
`field.file()` (a form's controls) and `messages` (a refusal is worded for
the log, in English) are refused: a type error in the generated file, and
named before anything is read.

The two are told apart by name, as Vite tells them apart: a variable whose
name starts with Vite's `envPrefix` (`VITE_` unless the config says
otherwise) is public, and every other is the server's. The `server`
declaration is never given a public variable, and the `client` declaration is
given nothing else. Before anything is read, a declaration naming a variable
of the other side is refused — Vite hands a public variable to the browser
whatever `server` says, and never hands `client` any other — and so is a
`field.list()` or a `field.object()` in either:

```text
src/env.ts: the server declaration declares what it cannot read:
  VITE_API_KEY: starts with envPrefix (VITE_), which makes it public — declare it in client and read it as import.meta.env.VITE_API_KEY
  ALLOWED_HOSTS: is a list, and a variable holds one string
```

The framework finds `src/env.ts` by its file name and reads its exports from
its syntax, as it reads a route file's: `export *` and a type-only export do
not count. A `src/env.ts` exporting neither `server` nor `client` by name
is warned about once, and nothing in it is read.

## Server variables

```ts
// src/lib/database.ts
import 'server-only';
import { env } from '@k8ordo/framework/env';

export const database = connect(env.DATABASE_URL);
```

`env` holds what the `server` declaration read, not the strings the
environment held: with `field.integer()` a value is a number. It is
read-only, and typed by what the declaration reads through the generated
`.k8ordo/register.gen.ts` (below).

Code the request handler runs reads it: a page, a layout, a `route.ts`, a
`guard.ts`, a Server Action, a `paths.ts`, and the modules they import —
at a module's top level too, since the handler reads the environment before
it loads any module of the application.

A module the browser loads cannot import `@k8ordo/framework/env`: a
`'use client'` one, or any module one imports. A build refuses every such
module by name, in one error, and `vite dev` refuses one the moment it is
compiled:

```text
@k8ordo/framework/env: it holds the server's environment, and a module the browser loads cannot read it — these are, and import it:
  src/components/settings.tsx
  src/lib/database.ts
pass what a client component needs as a prop, or declare a public variable in the client declaration src/env.ts exports and read it as import.meta.env
```

A value passed to a client component as a prop is in the HTML and the
payload, so pass what the visitor may see and nothing else. `import type`
from the entry is erased and passes.

Reading `env` where the handler has not read the environment — a module
evaluated on its own, as a unit test may — throws
`env: read where the request handler has not loaded src/env.ts`. Test such
code through the built handler ([Testing](../GUIDE.md#testing)). With no
`server` declaration, reading it throws
`env: it holds nothing, since src/env.ts exports no server declaration — declare there the variables the server reads`.

## Public variables

```tsx
// src/components/pager.tsx
'use client';

export function Pager() {
  const size = import.meta.env.VITE_PAGE_SIZE; // a number
  // …
}
```

Public variables are Vite's own `import.meta.env`, read the way Vite reads
them for the mode (`.env`, `.env.local`, `.env.[mode]`,
`.env.[mode].local` in `envDir`, and the process's environment, which
wins). The framework reads them through the `client` declaration and writes
what it read in place of each string — in the browser, the HTML render and
the server alike, under `vite dev` and in a build — so
`import.meta.env.VITE_PAGE_SIZE` is the number the declaration read. A
variable the declaration reads as `undefined` is written in as `undefined`.

A public variable is in the bundle: never put a secret in one. A variable
starting with `envPrefix` that `client` does not declare is still in
`import.meta.env`, as Vite puts it there — but it is a type error to read
(below).

## Types

When `src/env.ts` exports either declaration, `.k8ordo/register.gen.ts`
types both sides:

```ts
// .k8ordo/register.gen.ts (generated)
declare module '@k8ordo/framework/env' {
  interface Register {
    env: Produced<typeof server>;
  }
}

declare global {
  interface ImportMetaEnv extends Readonly<Produced<typeof client>> {}
  interface ViteTypeOptions {
    strictImportMetaEnv: unknown;
  }
}
```

`env` then has exactly what the `server` declaration reads —
`DATABASE_URL: string`, `POOL_SIZE: number` — and `import.meta.env` what the
`client` one reads beside Vite's own (`MODE`, `DEV`, `PROD`, `SSR`,
`BASE_URL`): `strictImportMetaEnv` makes a public variable `src/env.ts`
does not declare a type error, which holds when it declares only `server`
too. A number, an enum, a date or a time with neither `default` nor
`required` is typed with `undefined`. An export that is not `field.object({ … })` is a type error in
the generated file, and throws as the environment is read:
`src/env.ts: it exports client, which is not a declaration — it takes field.object({ … }) from '@k8ordo/field'`.
Without the generated `Register` — no `server` export, or `.k8ordo/` not
written or not in `include` — every name read from `env` is a type error that
says `no server declaration is registered`. `k8ordo generate` writes it
without the environment, so a CI job type-checks without the values a build
reads.

## When the environment is read

The declarations are read once, where the values are known, and nothing
reads the environment per request.

- **`vite dev`** reads both sides as the dev server starts, `.env` files
  included. When the environment does not satisfy `src/env.ts` the server
  keeps running and answers every request with a `500` saying why. Editing `src/env.ts` restarts the dev server, as editing a `.env` file
  does.
- **`mode: 'static'`** reads both at build time, `.env` files included —
  the pages are written then — and stops naming every variable refused.
- **`mode: 'server'`** reads the public variables at build time and writes
  them into the build. The server variables are read where the built
  handler is loaded — `node dist/server.js`, `vite preview`, a function on
  Vercel, a Worker — from `process.env` alone: no `.env` file is read in
  production. When they do not satisfy the declaration the handler does not
  load: `node dist/server.js` exits with `1`, naming each variable refused.
  `node --env-file=.env dist/server.js` reads a file into `process.env`, and
  a host's own settings do the same. On Cloudflare Workers `process.env`
  holds the Worker's variables and secrets under `nodejs_compat` with a
  compatibility date of 2025-04-01 or later. Deno reads only what
  `--allow-env` permits, and the handler asks for nothing but the names the
  declaration reads: `--allow-env=DATABASE_URL,SESSION_SECRET,POOL_SIZE`.

No message names a value, since a log is where a secret leaks. Each refusal
says what the variable is not:

```text
src/env.ts: the environment does not satisfy the server declaration:
  DATABASE_URL: is missing
  SESSION_SECRET: is shorter than 32 characters
  POOL_SIZE: is not a number
```
