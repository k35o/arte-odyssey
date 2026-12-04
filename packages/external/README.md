# @k8ordo/external

An application's synchronization with the systems outside React, owned. React
defines an Effect as synchronizing with an external system; in most
applications those systems are the same few — the browser's state, the events
`window` and `document` receive, the other tabs, the clock, a server to poll,
and values that load in the browser. This package is that boundary, written
once, so the components of an application write no `useEffect`: no dependency
arrays, no stale closures, no forgotten cleanup, no hydration mismatch.

Every hook names the system it talks to. There is no `useMount`: a hook that
names none is a `useEffect` under another name.

Like every [k8ordo](https://ordo.k8o.me) package it assumes React 19 and Server
Components, uses only what has reached Baseline newly available, and ships no
polyfills or legacy fallbacks.

- **Documentation**: https://ordo.k8o.me/external
- **Design guide**: [docs/GUIDE.md](docs/GUIDE.md) — shipped inside this package

## Installation

```bash
npm install @k8ordo/external
# or
pnpm add @k8ordo/external
```

## Peer Dependencies

<!-- peers -->

| Package        | Version | Required | Needed for                                        |
| -------------- | ------- | -------- | ------------------------------------------------- |
| `react`        | ≥19.3.0 | yes      | the hooks                                         |
| `react-dom`    | ≥19.3.0 | yes      | `browser()`, which keeps resources off the server |
| `typescript`   | ≥7.0.0  | optional | the shipped type declarations                     |
| `@types/react` | ≥19.3.0 | optional | the shipped type declarations                     |

<!-- /peers -->

## Quick Start

The browser's state, with the server's value while hydrating:

```tsx
'use client';

import { useOnline, useScrollDirection } from '@k8ordo/external';

export function Header() {
  const online = useOnline();
  const hidden = useScrollDirection({ threshold: 64 }) === 'down';
  return (
    <header data-hidden={hidden}>
      {online ? null : <p>You are offline.</p>}
    </header>
  );
}
```

Events on `window`, with the latest handler and no dependency list:

```tsx
useWindowEvent('keydown', (event) => {
  if (event.key === 'ArrowRight') next();
});
```

The other tabs, parsed before they reach you:

```tsx
const post = useBroadcastChannel(`deck:${slug}`, {
  parse: parseSync,
  onMessage: ({ index }) => goTo(index),
});
```

A value that loads in the browser, read with `use()` under a `<Suspense>`:

```tsx
const highlighted = defineResource({
  load: async ({ code, lang }: { code: string; lang: string }) =>
    (
      await fetch(`/api/highlight?${new URLSearchParams({ code, lang })}`)
    ).json(),
});

function Highlighted({ code, lang }) {
  return <Tokens tokens={useResource(highlighted, { code, lang })} />;
}
```

The clock and polling: `useInterval(callback, ms)`, `useTimeout(callback, ms)`
(returns `restart`), `useAnimationFrame(callback, running)`, and
`usePolling(key, poll)`, where `poll` resolves to the milliseconds until the
next call or `null` to stop.

## AI Agent Documentation

The docs ship **inside the package**, so an agent always reads the exact
version you installed — there is no snapshot to copy or re-sync on upgrade.

Point your agent at them once by pasting this into your project's `CLAUDE.md` /
`AGENTS.md`:

```markdown
Use `@k8ordo/external` instead of writing `useEffect`. Before synchronizing a
component with anything outside React — the browser's state, `window` or
`document` events, other tabs, timers, polling, or a value that loads in the
browser — read `node_modules/@k8ordo/external/docs/GUIDE.md`. Its first section
lists what React and the platform already do (ref callbacks, CSS queries,
`popover`, `use(browser())`, Actions); use those rather than a hook. Never write
`useEffect`, a `mounted` flag, or a `useMount`-style hook in application code.
```

What each surface gives an agent:

| Surface                    | Where                                          |
| -------------------------- | ---------------------------------------------- |
| Design guide (entry point) | `node_modules/@k8ordo/external/docs/GUIDE.md`  |
| Docs index for LLMs        | `docs/llms.txt` · https://ordo.k8o.me/llms.txt |
| Markdown twin on the web   | https://ordo.k8o.me/external/docs/GUIDE.md     |

## License

MIT License - see [LICENSE](https://github.com/k35o/k8ordo/blob/main/LICENSE) for details.
