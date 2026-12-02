# Environment variables

`src/env.ts` declares what the application reads from its environment, in
either mode. It exports up to two schemas, any Standard Schema that
validates synchronously (zod's `z.object()`, Valibot's `v.object()`,
ArkType's `type()`):

```ts
// src/env.ts
import { z } from 'zod';

// Read only by code the request handler runs.
export const server = z.object({
  DATABASE_URL: z.url(),
  SESSION_SECRET: z.string().min(32),
});

// Public: in every environment, the browser's included.
export const client = z.object({
  VITE_PAGE_SIZE: z.coerce.number().int().positive(),
});
```

The two are told apart by name, as Vite tells them apart: a variable whose
name starts with Vite's `envPrefix` (`VITE_` unless the config says
otherwise) is public, and every other is the server's. The `server` schema
is never given a public variable, and the `client` schema is given nothing
else. Either schema producing a name of the other side is refused, as is a
`server` schema asking for a public one: Vite hands such a variable to the
browser whatever the schema says.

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

`env` holds what the `server` schema produced, not the strings the
environment held: with `z.coerce.number()` a value is a number. It is
read-only, and typed by the schema's output through the generated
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
@k8ordo/framework/env holds the server's environment, and a module the browser loads cannot read it — these are, and import it:
  src/components/settings.tsx
  src/lib/database.ts
pass what a client component needs as a prop, or declare a public variable in the client schema src/env.ts exports and read it as import.meta.env
```

A value passed to a client component as a prop is in the HTML and the
payload, so pass what the visitor may see and nothing else. `import type`
from the entry is erased and passes.

Reading `env` where the handler has not read the environment — a module
evaluated on its own, as a unit test may — throws
`env is read where the request handler has not loaded src/env.ts`. Test such
code through the built handler ([Testing](../GUIDE.md#testing)). With no
`server` schema, reading it throws
`env holds nothing: src/env.ts exports no server schema`.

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
wins). The framework runs the `client` schema over them and writes what it
produced in place of each string — in the browser, the HTML render and the
server alike, under `vite dev` and in a build — so
`import.meta.env.VITE_PAGE_SIZE` is the number the schema made. A value is
written into the build as JSON, so it has to be a string, a finite number,
a boolean, `null`, or an array or a plain object of those; anything else
(a `Date`, a `bigint`) stops the build, naming the variable.

A public variable is in the bundle: never put a secret in one. A variable
starting with `envPrefix` that `client` does not declare is still in
`import.meta.env`, as Vite puts it there — but it is a type error to read
(below).

## Types

When `src/env.ts` exports either schema, `.k8ordo/register.gen.ts` types
both sides:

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

`env` then has exactly the `server` schema's output, and `import.meta.env`
the `client` schema's beside Vite's own (`MODE`, `DEV`, `PROD`, `SSR`,
`BASE_URL`): `strictImportMetaEnv` makes a public variable `src/env.ts`
does not declare a type error, which holds when it declares only `server`
too. An export that is not a Standard Schema is a type error in the
generated file. Without the generated `Register` — no `server` export, or
`.k8ordo/` not written or not in `include` — every name read from `env` is a
type error that says `no server schema is registered`. `k8ordo generate` writes it without the environment, so a
CI job type-checks without the values a build reads.

## When the environment is read

The schemas run once, where the values are known, and nothing reads the
environment per request.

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
  production. When they do not satisfy the schema the handler does not
  load: `node dist/server.js` exits with `1`, naming each variable refused.
  `node --env-file=.env dist/server.js` reads a file into `process.env`, and
  a host's own settings do the same. On Cloudflare Workers `process.env`
  holds the Worker's variables and secrets under `nodejs_compat` with a
  compatibility date of 2025-04-01 or later. Deno reads only what
  `--allow-env` permits, and the handler asks for nothing but the names the
  schema reads: `--allow-env=DATABASE_URL,SESSION_SECRET`.

No message names a value. A schema's own message that quotes the value it
refused is replaced, since a log is where a secret leaks:

```text
the environment does not satisfy the server schema src/env.ts exports:
  DATABASE_URL: Invalid URL
  SESSION_SECRET: refused — the schema’s message quotes the value, so it is left out
```
