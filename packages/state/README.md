# @k8ordo/state

Declare state by where it lives — URL search params, hidden history-entry
state, localStorage, sessionStorage, a cookie, or memory. Each boundary
place (URL, entry, Web Storage, cookie) declares its fields once, with
`@k8ordo/field`'s `field`, and that declaration derives the server-side read,
canonical links, salvage of stale data, and a client subscription with exact
per-key change detection; memory never crosses a boundary, so it is a typed
shared box with no fields. Links and GET forms write the URL before
JavaScript loads under any router (the server renders what they wrote
wherever it reads the search); imperative URL updates ride the Navigation
API.

Like every [k8ordo](https://ordo.k8o.me) package it assumes React 19 and Server
Components, uses only what has reached Baseline newly available, and ships no
polyfills or legacy fallbacks.

- **Documentation**: https://ordo.k8o.me/state
- **Design guide**: [docs/GUIDE.md](docs/GUIDE.md) — shipped inside this package

## Installation

```bash
npm install @k8ordo/state
# or
pnpm add @k8ordo/state
```

## Peer Dependencies

<!-- peers -->

| Package          | Version | Required | Needed for                                                             |
| ---------------- | ------- | -------- | ---------------------------------------------------------------------- |
| `@k8ordo/field`  | ^5.0.0  | yes      | the declarations of every place's fields                               |
| `react`          | ≥19.3.0 | yes      | `useAppState`                                                          |
| `@k8ordo/router` | ^5.0.0  | optional | page state that stays with the page on screen while the next one loads |
| `typescript`     | ≥7.0.0  | optional | the shipped type declarations                                          |
| `@types/react`   | ≥19.3.0 | optional | the shipped type declarations                                          |

<!-- /peers -->

Under `@k8ordo/router` — `@k8ordo/framework` included — a page state keeps
the values of the page on screen while the next one loads; the two agree on
that through a global symbol, so neither imports the other.

## Quick Start

One definition per place, in a shared module with no `'use client'`:

```ts
// state.ts
import { field } from '@k8ordo/field';
import { defineLocalState, definePageState } from '@k8ordo/state';

export const listState = definePageState('list', {
  url: {
    q: field.string(),
    page: field.integer({ min: 1, default: 1 }),
  },
});

export const prefs = defineLocalState('prefs', {
  fields: { view: field.enum(['grid', 'table'], { default: 'grid' }) },
});
```

```tsx
// page.tsx — a Next.js Server Component
import { StateSeed } from '@k8ordo/state';

import { listState } from './state';

export default async function Page({ searchParams }: PageProps<'/products'>) {
  const search = await searchParams;
  const url = listState.parseUrl(search); // typed, defaults applied
  const products = await fetchProducts(url);
  return (
    <StateSeed search={search}>
      <Filters />
      <ProductList products={products} />
      <a href={listState.href('/products', { ...url, page: url.page + 1 })}>
        next
      </a>
    </StateSeed>
  );
}
```

```tsx
// filters.tsx
'use client';
import { useAppState } from '@k8ordo/state';

import { listState, prefs } from './state';

export function Filters() {
  const [{ q, page }, update] = useAppState(listState);
  const [{ view }, updatePrefs] = useAppState(prefs, ['view']);

  return (
    <>
      <p>{q === '' ? 'all products' : `searching “${q}”`}</p>
      <button type="button" onClick={() => update({ page: page + 1 })}>
        next page
      </button>
      <button type="button" onClick={() => updatePrefs({ view: 'table' })}>
        table view
      </button>
    </>
  );
}
```

`parseUrl` needs a router that hands the page its search, as Next.js does,
and `StateSeed` hands the same search to the states below it, so the server's
render and the hydration show the URL's values. In `@k8ordo/framework`'s
server mode the framework seeds every page itself, and a page that reads the
search on the server exports the url declaration —
`export const search = listState.url` — and receives the slot already parsed
as its `search` prop. Static mode refuses that export at build time, since a
file is the same whatever the search holds; there `useAppState` reads the url
slot in the browser. A preference the server should render goes in
`defineCookieState` instead of `defineLocalState`: seeded with the request's
cookies — by the framework's server mode, or `<StateSeed cookies={await
cookies()}>` in Next.js — it renders from the first render, so the default
never flashes.

`update()` applies synchronously, batches per handler into one write (memory
applies per call), and returns `{ committed, finished }` handles.
`href(url, values)` puts the state on the URL the router built —
`href('/products')` from `@k8ordo/router`, a Next.js `Route`, or `''` for
the page itself — rewriting only its own params and omitting every field at
its default, so every link is canonical. A value its field refuses — a URL a
user edited, a row older code wrote — falls back to that field's default,
field by field, and a list keeps the items it accepts.

The [design guide](docs/GUIDE.md) covers the rest: the places and when each
fits, the `@k8ordo/field` declarations each place takes, history-entry
state, cookie state the server renders (and why it is never a secret), migrating stored rows with `version` and `migrate`,
batching and update handles, subscription granularity,
router requirements, building a link on the router's URL, reading local state before
hydration with `inlineRead()`, and GET forms with `@k8ordo/form`.

## AI Agent Documentation

The docs ship **inside the package**, so an agent always reads the exact
version you installed — there is no snapshot to copy or re-sync on upgrade.

Point your agent at them once by pasting this into your project's `CLAUDE.md` /
`AGENTS.md`:

```markdown
Use `@k8ordo/state` for URL, history-entry, localStorage, sessionStorage,
cookie and shared memory state. Before adding or changing state, read
`node_modules/@k8ordo/state/docs/GUIDE.md`. Declare each state by where it
lives (`definePageState` / `defineLocalState` / `defineSessionState` /
`defineCookieState` / `defineMemoryState`) in a shared module, read the url slot with `parseUrl`
where the router hands the page its search and a cookie state with
`parseCookies` where it hands the page the request's cookies, build links
with `href`, and subscribe on the client with `useAppState`. Declare fields
with `field` from `@k8ordo/field` (an absent value reads as its default;
a state takes no `password`, `file` or `required`); never put a secret in a cookie state
(the browser writes it, so it cannot be `HttpOnly`); never mirror a
definition's values into React state.
```

What each surface gives an agent:

| Surface                    | Where                                          |
| -------------------------- | ---------------------------------------------- |
| Design guide (entry point) | `node_modules/@k8ordo/state/docs/GUIDE.md`     |
| Docs index for LLMs        | `docs/llms.txt` · https://ordo.k8o.me/llms.txt |
| Markdown twin on the web   | https://ordo.k8o.me/state/docs/GUIDE.md        |

## License

MIT License - see [LICENSE](https://github.com/k35o/k8ordo/blob/main/LICENSE) for details.
