# Agent guide — packages/effects

`@k8ordo/effects` — an application's synchronization with the systems
outside React, owned, so application code writes no `useEffect`: the
browser's state (online, fullscreen, scroll direction), events on
`window` and `document`, other tabs (`BroadcastChannel`), the clock, a server
to poll, and values that load in the browser (resources read with `use()`).
The shared discipline (React 19 / RSC assumed, Baseline newly available
only, no polyfills) and how a new package joins are in the repository root's
[`CLAUDE.md`](../../CLAUDE.md).

User-facing documentation is in [`docs/GUIDE.md`](docs/GUIDE.md), shipped
inside the npm package.

## Commands

```bash
pnpm test          # browser only (every hook, hydration through renderToString + hydrateRoot; chromium, firefox, webkit)
pnpm build         # vp pack
pnpm typecheck
pnpm check         # check:write to auto-fix
```

## The invariants

- **Every hook names its external system.** A hook that would name none —
  `useMount`, `useEffectOnce` — is `useEffect` renamed, and is refused.
  So is a wrapper of something React or the platform already does (the
  GUIDE's first section) and a helper around `useState`. A new hook comes
  from a real application's need, with the system it talks to as its name.
- **No hook only tells hydration apart.** A part only the browser can render
  renders with `use(browser())` from `react-dom` under a `<Suspense>`, and a
  value only the browser knows comes from the hook that reads it, which
  carries its own server value. A `useHydrated` would be a second way to do
  the first, and rendering twice around hydration shifts the layout and
  works against progressive enhancement.
- **A value hook is `useSyncExternalStore` with a server snapshot.** The
  server snapshot is what the server renders and what the hydration render
  reads, so hydration never mismatches; the subscribe function is module
  level (or memoized on its options), so React does not resubscribe every
  render. A value hook never reads the browser in an effect and sets state.
- **Callbacks are `useEffectEvent`.** Every function a hook takes and calls
  later is the latest render's; only what changes the subscription itself
  (`type`, `name`, `ms`, `running`, `key`) is a dependency.
- **Suspending reads come from a cache, never from a store.** A promise
  handed to `use()` comes from the resource's per-key cache. A refresh
  re-renders readers with a state update, which joins the caller's
  transition; delivering the new promise through `useSyncExternalStore`
  would show the fallback even inside a transition. Readers subscribe in a
  layout effect, in the task that commits them: a passive effect runs a task
  later, and a refresh in between is caught up outside the caller's
  transition, so the fallback replaces what was on screen.
- **A resource never loads on the server.** `useResource` calls
  `use(browser())` first: a module-level cache on the server would be shared
  by every request.
- **Only a hook's module is `'use client'`.** `defineResource` lives in a
  module without the directive, so a definition can be imported from a
  Server Component's module; otherwise the server would call a client
  reference and the build would fail. `examples/nextjs`'s `/effects` page
  imports one.
- **Errors start with the hook's name** and say what was given.

## Layout

```
src/
  online.ts            useOnline
  fullscreen.ts        useFullscreen
  scroll-direction.ts  useScrollDirection (one tracker per threshold)
  events.ts            useWindowEvent, useDocumentEvent
  broadcast-channel.ts useBroadcastChannel
  timers.ts            useInterval, useTimeout, useAnimationFrame
  polling.ts           usePolling
  resource.ts          defineResource, resetResources (no 'use client')
  use-resource.ts      useResource
  testing.ts           resetResources (./testing): every resource's cache emptied
  index.ts
  test-support.tsx     Boundary and serverThenHydrate, for the tests only
```

## Conventions

- `type`, not `interface`; comments explain why the straightforward version
  was not used.
- Tests are browser tests. Hydration is tested by rendering with
  `renderToString` and hydrating that HTML with `hydrateRoot`
  (`serverThenHydrate`), and a guarantee about what is _never_ shown is
  checked against a record of every text the container showed, not a single
  look that could come before React renders.
- Tests state a guarantee in their name, English; comments and commits are
  Japanese except docs/ and this file.
