# Agent guide — packages/state

`@k8ordo/state` — declare state by where it lives. `definePageState` holds
the two faces of a history entry (typed URL search params + hidden entry
state) over the Navigation API; `defineLocalState` is localStorage,
`defineSessionState` sessionStorage (the same store over the other area),
`defineCookieState` a cookie the browser writes and the server reads,
`defineMemoryState` a typed shared box with no fields. Each boundary place
(url, entry, local, session, cookie) declares its fields once with `field`
(`@k8ordo/field`'s builders), and that declaration derives the server read
(`parseUrl`, `parseCookies`), canonical links (`href`, on the router's URL), stale-data
salvage, and the client subscription (`useAppState`). The shared discipline
(React 19 / RSC assumed, Baseline newly available only, no polyfills) and how
a new package joins are in the repository root's [`CLAUDE.md`](../../CLAUDE.md).

User-facing documentation is in [`docs/GUIDE.md`](docs/GUIDE.md), shipped
inside the npm package.

## Commands

```bash
pnpm test          # unit (codecs, node; going back in a top-level page via Playwright) + browser (hook + stores; chromium, firefox, webkit, over HTTPS)
pnpm build         # vp pack
pnpm typecheck
pnpm check         # check:write to auto-fix
```

## The invariants

- **Definitions are pure; stores are browser-only.** A definition holds
  declarations (a memory definition: its initial values) and pure
  functions. The live store is created lazily by the first `useAppState`, in a registry keyed
  by `kind + string key` — that is what survives HMR and what
  `resetState()` (the `./testing` entry, never the main one) clears
  for tests. Nothing in the package touches
  `navigation`/`location`/`localStorage`/`sessionStorage`/`document.cookie`/
  `cookieStore` at import time.
- **A definition brings its own store.** Each `define*State` binds, in
  `store/kind.ts`'s WeakMap, how its kind's store is made and what the
  server and hydration renders show (`setKind`), handing the store its
  codecs; `useAppState` only looks that up (`kindOf`), which throws
  `useAppState: "<key>" was not created by <definer> of this module instance` for a definition
  from another copy of the package. It imports no store itself: a bundler
  puts what a module importing `useAppState` loads together, so a module
  defining only a local state would otherwise carry every kind's store and
  `definePageState` with its URL codec. The stores import nothing but types
  from the definitions, so there is no cycle between the two.
  `src/chunks.test.ts` bundles a module per kind and reads what each loads.
- **The first render reads the request from a seed, never from a prop.**
  The server render and the hydration render come from the definition's
  `initial` (`store/kind.ts`), handed the `RequestSeed` that
  `RequestSeedContext` (`@k8ordo/contracts`) holds above the hook: a page
  state reads its url slot from the seed's search as `parseUrl` does, and a
  cookie state its cookie as `parseCookies` does; without a seed, the
  defaults. `@k8ordo/framework` provides the seed under server mode;
  anywhere else `StateSeed` (`state-seed.tsx`, no directive, so it runs
  in a Server Component) turns the request into one — the search as a
  string, and only the cookies `stateCookies` keeps, since the rest of the
  request would be written into the page — and hands it to `SeedProvider`
  (`'use client'`), which lays it over the seed above, so a layout's
  cookies and a page's search add up. There is no `initialUrl` or
  `initialCookie`: one seed above the tree replaces a value relayed to every
  call. `use-app-state.browser.test.tsx` hydrates seeded and unseeded
  renders; `state-seed.test.ts` holds what crosses to the browser.
- **`update()` applies synchronously and writes in a microtask.** The echo is
  canonical — the merged state is read through the fields inside `update()`
  with the same salvage an arrival gets, so no render ever shows a value a
  field refuses. On page, local, session and cookie state, all `update()`
  calls made synchronously in one handler share one write and one
  `{committed, finished}` handle (an `await` between calls starts a new
  batch). A page batch that lands back where it started must not navigate or
  touch the entry; local, session and cookie have no such check and rewrite
  their row. Routing is by what
  changed, compared on live values: url+entry changes are one
  `navigation.navigate()` (atomic), entry-only changes are
  `updateCurrentEntry()` (no navigation, so `history: 'push'` has no effect),
  local and session are one `setItem`, cookie one `cookieStore.set()` whose
  promise settles
  the handle. Memory has neither fields nor write to batch: each call swaps
  the snapshot and returns its own handle, settled on the spot.
- **A `replace` that changes the URL keeps 100 ms from the last url write.**
  WebKit rejects a document's navigations past 200 in ten seconds
  (`QuotaExceededError: Navigation rate limit exceeded`, measured: the 201st
  fails, and the budget is back ten seconds after the first), and a slider
  writing on every input reaches that in seconds. `flush` leaves such a
  batch open and comes back on a timer; updates made meanwhile join it and
  share its handle. `lastUrlWrite` is module-level because the budget is the
  document's, not a store's; `dispose` resets it so a test starts with a
  free write. A `push` is never held back, and one arriving on a waiting
  batch flushes it in a microtask. When the URL's pathname moves, `sync`
  drops whatever batch is still open and rejects its handle with an
  `AbortError`: a navigation cannot be started from inside the `navigate`
  event that leaves the page (it aborts that one), so the write cannot be
  finished first, and written later it would land on the next page.
- **The hash slot is one value, and a fragment the field refuses is left
  alone.** `hash/codec.ts` reads `location.hash` through one field (not an
  object: a fragment is one string) and the value is the field `hash` of the
  flat state, so a `url` or `entry` field of that name is refused. A
  refused fragment is an anchor: it reads as the default, and because
  `flush` compares live values, writing the default over it changes nothing
  and it stays. `urlChanged` includes the hash, so a hash write is thinned
  and pushed like a url write. Setting a fragment is a `hashChange` the
  router leaves to the browser (same document, no scroll without an element
  of that id, entry state carried by `navigate`'s `state`); dropping it is
  not a fragment navigation, and WebKit announces it with `hashChange` true
  and `destination.sameDocument` false, loading a document unless it is
  intercepted — which is why `routerIntercepts` (`@k8ordo/contracts`) reads
  both, for the router and for `mountPageUrl` alike.
- **A pending batch survives concurrent events.** `sync`/`onStorage` overlay
  the unflushed patch on the fresh platform values, and `flush` rebuilds its
  target from live values + patch — never from the snapshot. Without both, a
  neighbouring store's synchronous `currententrychange` (from
  `updateCurrentEntry`) rolls the batch back and the write is silently lost;
  the "combo" browser test is the regression guard. Cookie writes are
  asynchronous, which adds two rules to the cookie store. Its writes run one
  at a time, each building its target from the cookie after the previous one
  landed — otherwise a second batch reads the cookie before the first
  batch's write is in it and overwrites that batch's fields with stale
  values. And it holds off re-reading while any of its writes is queued or in
  flight: a `change` arriving then shows a value older than the echo, and
  reading it would flash the echo back. The last write to settle re-reads (a
  refused one only if a change was skipped meanwhile, so a refusal otherwise
  keeps the echo, as local does).
- **A page state reads the URL of the tree it renders in.** An intercepting
  router commits the URL before the next tree arrives, and the tree being
  left stays on screen meanwhile; one `useSyncExternalStore` snapshot cannot
  answer both. `<Router>` and `@k8ordo/framework`'s runtime provide, per
  tree, the pathname it was applied for (`TreePathname`, a context
  `@k8ordo/contracts` keeps on `globalThis`, which this package bundles
  as the router does, since it never loads the router), and
  `useAppState` hands it to a page store. When the URL's pathname moves,
  the store freezes the snapshot (and the picks handed out) for the
  pathname left, if anything there subscribes, and answers a tree whose
  pathname is not the URL's from it. The URL coming back to that pathname
  drops it and notifies every subscriber: the URL's values may equal the
  next page's, and `applyNext` would tell no one. One no subscriber reads
  is dropped at the next move, not as the last one leaves, because a
  component subscribing again passes through none. An `update()` from a
  tree being left writes nothing and settles: what it shows is no longer
  the URL's, and the write would load the next page again with values that
  never showed. Where no router provides a tree, the context is `null` and
  everything follows the URL. `use-app-state.browser.test.tsx` holds each
  of these; `examples/static-basic` holds them under the framework.
- **A page store also re-reads on `popstate`.** WebKit, in a document it read
  again on coming back from another origin, dispatches no
  `currententrychange` for a traversal to an earlier entry, and `popstate` is
  the only news of it. Re-reading twice elsewhere changes nothing: `sync` is
  idempotent and `applyNext` tells no one of equal values. In that stretch
  `currentEntry` still names the document's own entry, so the URL's values are
  right and the entry's are whatever that entry holds: there is no key to read
  the real one by. `traversal.test.ts` holds the URL's.
- **Shared ground stays shared.** A page store rewrites only its own URL
  params and only its own namespace in the entry-state object — the rest of
  both travels untouched with every write it makes.
- **Change detection is per key and exact** (`store/core.ts`): notification
  filters on the definition's static key set (the declared fields, or
  memory's initial values) with `sameValue` — `Object.is`, recursing
  structurally into arrays and plain objects (anything else — Date, Map, class instances —
  compares by reference); unchanged fields keep their object identity across
  snapshots.
- **Refused Web Storage is not an error on screen.** A browser that blocks
  site data throws from the `localStorage` getter itself; `areaOf` hands the
  store an area whose `getItem` and `setItem` rethrow that error, so a refused
  area and a throwing `getItem` take one road. Stores are created during a
  render, so the first read takes a refusal as nothing stored. A `storage`
  event that cannot be read keeps the values on screen, a stale row's write
  back waits for the next load, and `flush` passes the refusal to the handle
  without writing: a row it could not read must not be overwritten with
  defaults. The echo stays either way, which is what keeps updates in memory
  until the next load.
- **Boundary data is input.** URL params, Web Storage and cookie JSON, and
  restored entry state salvage field-by-field to their own defaults — never a
  throw, never a poisoned sibling, and a list keeps the items it accepts.
  Memory has no fields because its values never cross a boundary.
- **A versioned row is `[version, values]`; an unversioned one is the bare
  values object** (`row/codec.ts`). Local and cookie definitions take an
  optional `{ version, migrate }`; the array envelope can never be mistaken
  for an unversioned row, which is always an object, and a bare object in a
  versioned definition reads as version 0. Older rows go through `migrate`
  then salvage and come back `stale`, which the browser stores write back —
  never during a render, where stores are created: the Web Storage store in
  a microtask that re-reads the row and writes only if it is still stale, the
  cookie store as an empty-patch write on its serialized chain (never from
  inside `write()`, whose own `read()` would re-trigger it). `parseCookies`
  migrates but never writes.
  Newer rows are salvaged and never written back (the newer tab owns them),
  and a throwing `migrate` reads as nothing stored and leaves the row for a
  fixed `migrate` to retry. `RowCodec.read` returns it as `failed` with the
  error: the browser stores hand that to `reportError` once per raw row text
  (at the first read, or at a `storage` / `change` event that reads a row not
  reported yet — events re-read the same row), and `parseCookies` logs it
  with the key (`reportError` is not Node's). A flush that reads a failed row
  writes nothing and rejects its handle with the error, and an event that
  reads one applies nothing, so the echo stays in memory either way — a row
  it could not read is neither overwritten with defaults plus the patch nor
  read as defaults over the values on screen, the rule refused Web Storage
  follows. Session state takes no version by design.
- **A url value is canonicalized by the road it comes back on.** The url
  codec's `salvage` is `parse(new URLSearchParams(search(values)))`, not a
  `read` of the typed values: the echo is what the URL will hold, so a
  difference no URL carries (`-0` and `0`) never reaches it. What a URL
  cannot hold is refused when the codec is built (`refuseUnheld`) — an
  object, a list of anything but a scalar kind, and a list with a `default`
  (absence and an empty list are the same URL, so it could never write
  `[]`). A value with no URL spelling (`write` returns `null`: a string for
  an integer field) throws out of `update()` before the batch is touched,
  since a rejected handle is invisible to the fire-and-forget caller that is
  the normal case. Entry, local, session and cookie `salvage` is the codec's
  `parse` — `read` of `field.object(fields)` over the typed values, no
  structured clone, no JSON — which holds because a declaration reads its
  own output unchanged, and only values JSON keeps (a date is its string).
- **A link is built on the router's URL.** `href(url, values)` takes the
  destination as the router built it — `@k8ordo/router`'s `href()`, a
  Next.js `Route`, or `''` for the page itself — and rewrites only this
  definition's url params, in canonical form after the URL's other params,
  which stay in their spelling: the page store's _Shared ground stays
  shared_, applied to a link. Only a hash slot touches the fragment (set from
  `values.hash`, dropped at the default); without one the URL's own stays.
  It adds no base and never reads `import.meta.env`: the router's `href()`
  has put the base there, and adding it here carried it twice. The type is
  the URL given, or it followed by `?…` / `#…` — an approximation when the
  URL already carries this definition's params or a fragment — so the
  pattern is checked by the router and a typed route by whoever takes the
  link (Next.js's `<Link>`); this package has no `Register` and imports
  nothing of the router, not even a type. The router stays an optional peer
  all the same: the tree-pathname handshake ties the two at run time, and
  the peer range is what makes a package manager warn about a mismatched
  pair. Keep it the one way to put state on a URL: no `search()` beside it,
  no path of its own.
- **No history-API fallback.** Imperative url updates assume an intercepting
  router; links and GET forms are the path that works everywhere. Updates
  that change only entry, local, session, cookie or memory values never
  navigate, so they work under any router.
- **A cookie state is a preference, never a secret.** The browser writes it,
  so it cannot be `HttpOnly`; the server reads it as input through the
  fields. It is written `Path=/; SameSite=Lax; Max-Age=400 days` (the API adds
  `Secure`): `Lax` because the API's default `Strict` drops the cookie from
  the first request arriving from another site, which is exactly where the
  server render would otherwise show the defaults. Reads go through
  `document.cookie` — `useSyncExternalStore` needs a synchronous snapshot and
  `cookieStore.get()` is a promise; writes and cross-tab sync go through the
  Cookie Store API.
- **A server's write of a cookie state is the browser's write.**
  `cookie(patch, current)` reads `current` as `parseCookies` does, lays the
  patch over it as the store's flush lays the batch over the cookie it
  re-reads (`resolvePatch`, so an undeclared field throws there as in
  `update()`), salvages, and returns `COOKIE_ATTRIBUTES` — the constant the
  store spreads into `cookieStore.set` — with `httpOnly: false`. A row
  `migrate` could not read makes it throw (the error as `cause`) rather
  than return defaults plus the patch, the flush's refusal. Never let it
  fill the fields the patch leaves out with defaults: a Server Action that
  changes one field would silently reset every other one the visitor saved.

## Layout

```
src/
  fields.ts            the place types (UrlField(s), HashField, StoredField(s)), refuseUnheld, FieldValues
  values.ts            StateValues, isRecord, sameValue
  url/codec.ts         url fields ⇄ URLSearchParams: parse + canonical search
  hash/codec.ts        HashCodec: one field ⇄ the URL's fragment
  entry/codec.ts       StoredCodec: read stored values as field.object(fields) (entry, local, session, cookie)
  page-state.ts        definePageState(); slot disjointness; urlReader (a url declaration's reader, for the framework)
  internal.ts          the ./internal entry: urlReader, which only the framework's generated table imports
  storage-state.ts     defineLocalState() / defineSessionState(); storageKey, inlineRead
  cookie-state.ts      defineCookieState(); cookie name, parseCookies, cookie() for a server's write
  row/codec.ts         RowCodec: [version, values] envelope, migrate, stale write-back flag
  memory-state.ts      defineMemoryState() — no fields by design
  store/core.ts        snapshot core: key-diff notify, picks, update handles
  store/kind.ts        setKind / kindOf: the store and initial values each definition binds
  store/registry.ts    kind+key-keyed store registry + resetState()
  store/page-store.ts  Navigation API wiring, batching, atomic two-face flush
  store/storage-store.ts Web Storage wiring (local, session), storage-event sync
  store/cookie-store.ts Cookie Store API wiring, change-event sync, in-flight guard; COOKIE_ATTRIBUTES
  store/memory-store.ts
  use-app-state.ts     the client hook ('use client'); the store its definition bound, the seed for the first render
  state-seed.tsx       StateSeed: the request turned into a seed, in a Server Component
  seed-provider.tsx    SeedProvider ('use client'): the seed laid over the one above
  testing.ts           the ./testing entry: mountPageUrl() (a router stand-in) + resetState()
  traversal.test.ts    serves fixtures/traversal with Vite and opens it top-level
fixtures/
  traversal/           a page on useAppState, for going back
```

## Declarations from `@k8ordo/field`

Fields are `@k8ordo/field` declarations, which the application builds with
that package's `field`; this package exports none, and takes the package as a
required peer (never bundled, so an application and this package read one
copy). Every read and write goes through its `read` and `write`. `field`
holds every kind and option, so a place says what it takes twice. The types
(`fields.ts`): `UrlField`, `HashField` and `StoredField` refuse
`password` and `file`, the `required: true` mark, and outside `url` the
`messages` mark (`@k8ordo/field` puts the marks on a builder's return
type). And `refuseUnheld`, by name, as `<api>: <place> field "<name>" …`,
for what reaches it past the types: a `file` or `password`, a `required`
field, `messages` outside `url`, and in the url or hash anything a string
cannot spell — recursing through a stored list's item and an object's
fields. A url field keeps its `messages` because a GET form whose fields are
the url declaration shows them. A stored slot is read as one
`field.object(fields)` (`entry/codec.ts`), so salvage descends into objects
and lists the same way in every place; a url param is read with
`read(declared, getAll(key))`, a scalar taking the first string, and the url
codec's salvage is `parse(search(values))` (_A url value is canonicalized by
the road it comes back on_).

## Conventions

- `type`, not `interface`.
- **A local or session definition owns its storage key.** `storageKey` on the
  definition is the one place `k8ordo-state:<key>` is spelled — the store
  reads it from there — and `inlineRead()` renders the pre-hydration read as
  a self-contained expression so an app never hand-writes the key or the
  JSON envelope into an inline script. The fields cannot be read there,
  which is why it returns the raw object or `null` and the GUIDE calls it untrusted;
  for a versioned definition it also returns `null` for any other version,
  since `migrate` cannot run there either.
  A cookie definition likewise owns `cookieName` (`k8ordo-state.<key>` — `.`,
  not `:`, because a cookie name is an HTTP token, and a key that would break
  the token is refused at define time) and `cookie()`, the name, value and
  attributes a server hands its cookie API when it sets the same cookie, so
  an app never copies the attributes or the JSON envelope either. The value
  is left unencoded because that API (`cookies().set`, Next.js's)
  percent-encodes on the way out and `parseCookies` receives the value
  decoded once; only the browser store encodes it itself, since the Cookie
  Store API writes a value verbatim. `examples/server-basic`'s handler test
  is the round trip.
- Duplicate definition keys within a kind are NOT detected at runtime: an
  HMR re-evaluation legitimately re-registers the same key, so a warning
  would cry wolf on every edit. The GUIDE tells users to treat keys as
  global names; revisit only with a comparison of the declarations.
- Browser tests play the router with `mountPageUrl()` (`src/testing.ts`, the
  `./testing` entry users get): a `navigate` listener that intercepts as
  `@k8ordo/router` does (`routerIntercepts`), placing neither viewport nor
  focus.
  Without it, `navigation.navigate()` in the test iframe would be a
  cross-document load and kill the runner. Its cleanup resets the registry
  before it puts the URL back — a store disposed first cannot write a
  waiting batch onto the restored URL — and restores with `navigate`, not
  `updateCurrentEntry`, which refuses an `undefined` state. The entry holds
  nothing of Storybook's: reading `parameters` is the application's.
- Going back is asserted in `traversal.test.ts`, never in the browser tests:
  inside Vitest's iframe, Firefox runs a traversal's handler twice and then
  loses `currentEntry`, which stops every test after it.
- The browser tests are served over HTTPS (`@vitejs/plugin-basic-ssl`): the
  Cookie Store API always sets `Secure`, and WebKit drops a `Secure` cookie
  from `http://localhost`. HTTPS puts Vite on Node's HTTP/2 server, which
  resets a finished response stream nobody read the request of; with the send
  queue backed up the reset overtakes the end of the body and Firefox fails
  the module load, so the config drains every GET (`drainRequests`).
- The `storage` event fires only in other tabs; tests simulate a foreign
  tab's write with `setItem` + a dispatched `StorageEvent`. The cookie
  `change` event fires in this tab too, so a test's own `cookieStore.set()`
  is the foreign write. Tests that need a write held in flight spy on
  `CookieStore.prototype.set`.
- Tests state a guarantee in their name, English; comments and commits are
  Japanese except docs/ and this file.
