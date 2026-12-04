# @k8ordo/field

A value declared once — its kind, its constraints, its default, and the words
a form shows when it refuses one — as plain data.
`field.integer({ min: 1, default: 1 })` returns
`{ '~kind': 'integer', min: 1, default: 1 }`, typed as the `number` it reads
as, and every package that takes a declaration reads that data for its own
place: `@k8ordo/state` a URL param or a stored value, `@k8ordo/form` a form's
fields, `@k8ordo/framework` a route's params and the environment. So a page
state's url declaration is also a GET form's fields, and nothing is written
twice. No transforms and no schema library: a value is read as its kind, and a
refusal is named by the `ValidityState` flag the browser sets for the same
mistake.

Like every [k8ordo](https://ordo.k8o.me) package it uses only what has
reached Baseline newly available, and ships no polyfills or legacy fallbacks.

- **Documentation**: https://ordo.k8o.me/field
- **Design guide**: [docs/GUIDE.md](docs/GUIDE.md) — shipped inside this package

## Installation

```bash
npm install @k8ordo/field
# or
pnpm add @k8ordo/field
```

## Peer Dependencies

<!-- peers -->

| Package      | Version | Required | Needed for                    |
| ------------ | ------- | -------- | ----------------------------- |
| `typescript` | ≥7.0.0  | optional | the shipped type declarations |

<!-- /peers -->

It imports nothing, React included, so a declaration module loads on the
server, in the browser and in `vite.config.ts` alike.

## Quick Start

```ts
import { field } from '@k8ordo/field';
import type { ValuesOf } from '@k8ordo/field';

export const filter = {
  q: field.string({ maxLength: 100 }),
  page: field.integer({ min: 1, default: 1 }),
  sort: field.enum(['new', 'old'], { default: 'new' }),
};

export type Filter = ValuesOf<typeof filter>;
// { q: string; page: number; sort: 'new' | 'old' }
```

Hand the declarations to the package that keeps the value:

```ts
import { defineForm } from '@k8ordo/form';
import { definePageState } from '@k8ordo/state';

export const listState = definePageState('list', { url: filter });
export const filterForm = defineForm({ fields: listState.url });
```

Each package refuses, as it is handed one, a declaration its place cannot
hold — a page state a `password`, a form a `boolean` that defaults to `true`
— by type where it can, and by name otherwise.

## AI Agent Documentation

The docs ship **inside the package**, so an agent always reads the exact
version you installed — there is no snapshot to copy or re-sync on upgrade.

Point your agent at them once by pasting this into your project's `CLAUDE.md` /
`AGENTS.md`:

```markdown
Use `@k8ordo/field` to declare a value for `@k8ordo/state`, `@k8ordo/form` or
`@k8ordo/framework`. Before declaring one, read
`node_modules/@k8ordo/field/docs/GUIDE.md`. Import `field` from
`@k8ordo/field` everywhere — no other package exports it. A declaration is
data: never hand-write one, never add a transform (a date stays its
`'YYYY-MM-DD'` string), and name its value's type with `ValueOf` /
`ValuesOf`. What a place accepts is in the guide of the package that takes the
declaration.
```

What each surface gives an agent:

| Surface                    | Where                                          |
| -------------------------- | ---------------------------------------------- |
| Design guide (entry point) | `node_modules/@k8ordo/field/docs/GUIDE.md`     |
| Docs index for LLMs        | `docs/llms.txt` · https://ordo.k8o.me/llms.txt |
| Markdown twin on the web   | https://ordo.k8o.me/field/docs/GUIDE.md        |

## License

MIT License - see [LICENSE](https://github.com/k35o/k8ordo/blob/main/LICENSE) for details.
