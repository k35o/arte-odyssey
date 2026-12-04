# @k8ordo/effects

An application's synchronization with the systems outside React, owned.

React's own definition of an Effect is "synchronizing with an external
system". In a typical application the external systems are few and always
the same: the browser's state (is it online, fullscreen, which way is it
scrolling), the events `window` and `document` receive, the
other tabs, the clock, a server that has to be asked again, and values that
can only be read in the browser. This package is that boundary, written
once, so the components of an application never write `useEffect`
themselves — and never get a dependency array, a stale closure, a missing
cleanup or a hydration mismatch wrong.

Every hook here names the system it talks to. A hook that would name none —
`useMount`, `useEffectOnce`, `useUpdateEffect` — is a `useEffect` under
another name, and is not here.

Like every k8ordo package it assumes React 19 and Server Components, uses
only what has reached Baseline newly available, and ships no polyfills or
legacy fallbacks.

## What it does not own

What React or the platform already does is not wrapped. What to write
instead:

| You want                                          | Write                                                                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| The document's title or a `<meta>`                | `<title>` / `<meta>` inside the component (React 19 hoists them)                                                        |
| An element's own events or observers              | its `on*` prop (`onFullscreenChange` too), or a ref callback that adds the listener or observer and returns the cleanup |
| Layout by viewport or container size              | CSS media queries and container queries — not `useMediaQuery` / `useWindowSize`                                         |
| Opening and closing                               | `popover`, `<dialog>`, `command` / `commandfor` — not `useDisclosure`                                                   |
| A part only the browser can render                | `use(browser())` from `react-dom` under a `<Suspense>` (below) — not a `mounted` flag or a `useHydrated`                |
| Data the server can read                          | a Server Component that passes the promise down, and `use()` in the client                                              |
| A change on the server                            | an Action: a Server Function with `useActionState` or `useTransition`                                                   |
| A value computed from props or state              | compute it during render                                                                                                |
| Something to do because the visitor did something | the event handler                                                                                                       |
| Reporting a render error                          | an error boundary, or the root's `onCaughtError` / `onUncaughtError`                                                    |
| Registering a service worker                      | one call from the client entry, outside any component                                                                   |
| Scrolling to an element once it renders           | a ref callback on it                                                                                                    |
| The latest props inside your own effect           | `useEffectEvent` — but first, check whether one of the hooks below is the effect                                        |

### No `useHydrated`

A part only the browser can render — it depends on what this browser
supports, on its time zone, on an API the server does not have — renders in
the browser alone:

```tsx
'use client';

import { use } from 'react';
import { browser } from 'react-dom';

function BaselineNotice() {
  use(browser('the notice depends on what this browser supports'));
  return supportsBaseline() ? null : <p>Your browser is out of date.</p>;
}

// <Suspense fallback={null}><BaselineNotice /></Suspense>
```

The server writes the `<Suspense>` fallback into its HTML, and the browser
renders the part from its first render. A value only the browser knows comes
from the hook that reads it, which carries its own value for the server:
`useOnline` below, and the colour scheme's guess from `@k8ordo/color-scheme`'s
hook. So there is no hook that only says whether hydration has happened.
Rendering the server's HTML and then something else once hydrated shifts the
layout, and HTML that stands in for what JavaScript will draw later works
against progressive enhancement.

And what another package owns: what is kept across loads (localStorage,
sessionStorage, cookies, the URL) is `@k8ordo/state`'s; the colour scheme
and `prefers-color-scheme` are `@k8ordo/color-scheme`'s; the pathname and
navigation are `@k8ordo/router`'s; copying to the clipboard is
`@k8ordo/ui`'s `CopyButton`.

Nothing here is a React state helper either (`useToggle`, `useDebounce`,
`usePrevious`): those wrap `useState`, which is the one way to write them.

## The shape of it

| System              | API                                                                                                         | On the server and while hydrating |
| ------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------- |
| The network         | `useOnline(): boolean`                                                                                      | `true`                            |
| Fullscreen          | `useFullscreen(): [boolean, (on: boolean) => Promise<void>]`                                                | `false`                           |
| Scrolling           | `useScrollDirection({ threshold? }): 'up' \| 'down' \| null`                                                | `null`                            |
| `window` events     | `useWindowEvent(type \| null, handler)`                                                                     | nothing runs                      |
| `document` events   | `useDocumentEvent(type \| null, handler)`                                                                   | nothing runs                      |
| Other tabs          | `useBroadcastChannel(name, { parse, onMessage? })` → `post`                                                 | nothing runs                      |
| The clock           | `useInterval(ms, callback)`, `useTimeout(ms, callback)` → `restart`, `useAnimationFrame(running, callback)` | nothing runs                      |
| A server, again     | `usePolling(key, poll)`                                                                                     | nothing runs                      |
| A browser-only read | `defineResource({ load })`, `useResource(resource, key)`                                                    | the nearest `<Suspense>` fallback |

Every hook is a client hook (its module is `'use client'`), so call them from
Client Components. `defineResource` is not a hook and has no directive, so a
resource can be defined in any module. A hook that reads returns the value; one that also
writes returns `[value, update]`, as `useState` does. A hook that only
subscribes returns nothing (`useWindowEvent`, `useInterval`, `usePolling`),
and one that only writes returns the function that writes
(`useBroadcastChannel`'s `post`, `useTimeout`'s `restart`). Every callback a hook
takes — a handler, `onMessage`, a timer's callback, `poll` — is the latest
render's when it runs, so it reads current props and state and never
restarts what it is attached to.

A hook that attaches to something takes what it attaches to first — the
event `type`, the channel `name`, `ms`, `running`, the polling `key` — and
the callback last. `null` there (`false` for `running`) stops it: the hook
attaches to nothing until it is given one again.

## The browser's state

The three value hooks return what the server rendered while the server's HTML
is being hydrated, and the browser's value straight after. Hydration never
mismatches, and a component the browser mounts later reads the browser's
value from its first render.

### Online

```tsx
const online = useOnline();
return online ? null : <p>You are offline.</p>;
```

`navigator.onLine` and its `online` / `offline` events. The server cannot
know the visitor's connection, so it renders `true`.

### Fullscreen

```tsx
const [fullscreen, setFullscreen] = useFullscreen();

<button onClick={() => void setFullscreen(!fullscreen)} type="button">
  {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
</button>;
```

The value is whether any element is fullscreen. `setFullscreen(true)` puts
the whole page (`<html>`) fullscreen; `setFullscreen(false)` leaves.
It returns the browser's promise, which rejects when the browser refuses —
as it does outside a click or a key press — so call it from an event
handler and handle the rejection if you can do anything about it. To put one
element fullscreen, call `element.requestFullscreen()` in the handler; the
value follows either way.

### Scroll direction

```tsx
// A header and a dock that hide while the visitor scrolls down.
export const useHidesOnScroll = () =>
  useScrollDirection({ threshold: 64 }) === 'down';
```

`'down'`, `'up'`, or `null` until the page has scrolled. Scrolling down
within `threshold` pixels of the top leaves the direction as it was, so a
bar that hides on the way down stays at the top of the page; scrolling up
turns it `'up'` anywhere. Every component that asks with the same threshold
reads one record, so two of them never disagree, and one mounted later reads
the direction the others already see. To use the same threshold in two
places, put the call in one hook of your own, as above.

## Events on `window` and `document`

```tsx
useWindowEvent('keydown', (event) => {
  if (event.key === 'Escape') setPresenting(false);
});

useDocumentEvent('visibilitychange', () => {
  if (document.visibilityState === 'hidden') save();
});
```

The listener is added once while the component is mounted and removed when it
unmounts; the handler it calls is the latest render's, so `setPresenting` and
any prop it reads are current without a dependency list. `type` is typed
from `WindowEventMap` / `DocumentEventMap`, and so is the event.

`type` may be `null` to listen to nothing — a key that matters only while
something is open:

```tsx
useWindowEvent(presenting ? 'keydown' : null, (event) => {
  if (event.key === 'Escape') setPresenting(false);
});
```

These are for the two targets that no element stands for. For an element's
own events, use its `on*` prop, or a ref callback:

```tsx
<ul
  ref={(list) => {
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => {
      observer.disconnect();
    };
  }}
/>
```

## Other tabs

```tsx
type Sync = { type: 'sync'; index: number };

const parseSync = (data: unknown): Sync | undefined =>
  typeof data === 'object' &&
  data !== null &&
  'type' in data &&
  data.type === 'sync' &&
  'index' in data &&
  Number.isInteger(data.index)
    ? { type: 'sync', index: data.index as number }
    : undefined;

const post = useBroadcastChannel(`deck:${slug}`, {
  parse: parseSync,
  onMessage: ({ index }) => {
    goTo(index);
  },
});

// in a handler
post({ type: 'sync', index: next });
```

`useBroadcastChannel(name, { parse, onMessage })` joins the
[`BroadcastChannel`](https://developer.mozilla.org/docs/Web/API/BroadcastChannel)
called `name` while the component is mounted and returns the function that
posts to the other tabs on it. A tab never receives its own messages.

`parse` is required. What another tab sends is outside this code's control —
an older deployment still open in another tab, or a page that picked the same
name — so it is parsed before `onMessage` sees it; return `undefined` to
drop it. A sender that receives nothing still passes `parse`: it is where the
message's type comes from.

`name` may be `null` to join nothing (a session that has not started yet);
posting then — or before the component has mounted — sends nothing.

## The clock

```tsx
// Tell the presenter's window this one is alive, every five seconds.
useInterval(5000, () => {
  post({ type: 'alive' });
});

// Close the presenter's window when the viewer stops saying so.
const restart = useTimeout(15_000, () => {
  window.close();
});
useBroadcastChannel(channelName, { parse: parseAlive, onMessage: restart });
```

`useInterval(ms, callback)` calls the latest callback every `ms`
milliseconds while mounted; `null` stops it, and a different `ms` starts the
count again. `useTimeout(ms, callback)` calls it once, `ms` after mounting;
`null` cancels it. It returns `restart`, which starts the wait again from
now — a watchdog restarts it on every sign of life — and re-renders the
component to do so. A negative, infinite or `NaN` `ms` is refused by name.

```tsx
// Render a long list a batch per frame, so no single task renders it all.
const [count, setCount] = useState(20);

useAnimationFrame(count < items.length, () => {
  startTransition(() => {
    setCount(count + 50);
  });
});

return items.slice(0, count).map((item) => <Row item={item} key={item.id} />);
```

`useAnimationFrame(running, callback)` calls the latest callback before every
frame the browser paints, with the frame's timestamp, while `running` is
`true`; `false` stops it, so work spread over frames stops once it is done.
For a callback on every frame for as long as the component is mounted, pass
`true`. The callback is the latest committed render's, so frames that come
before a transition commits read the same `count` and add one batch, not one
per frame.

## Polling a server

```tsx
usePolling(mode === null ? null : `${threadId}:${mode}`, async (_, signal) => {
  const response = await fetch(`/api/threads/${threadId}`, { signal });
  const thread = await parseThread(response);
  if (thread.status === 'running') return 2000; // ask again in two seconds
  onSettled(thread);
  return null; // done
});
```

`usePolling(key, poll)` calls `poll` once the component mounts, then again as
many milliseconds later as it resolves to, until it resolves to `null`. The
interval is the answer's, so backing off after a failure, or asking sooner
while something is about to finish, is a return value.

- `key` is what polling restarts on: a new key aborts the call in flight —
  through the `signal` `poll` receives — and starts again; `null` stops
  polling. It is a string, a number or a boolean, compared with `Object.is`,
  so an object made during render cannot restart it every render; build a
  string from what should restart it.
- `poll` is the latest render's, so it reads current props and state; the
  key it receives is the one this round started with.
- A rejected `poll` — or one that resolves to a negative or non-finite
  number — stops polling and is thrown during the next render, for the
  nearest error boundary. To keep polling after a failure, catch it inside
  `poll` and return the delay.

## Reading in the browser

```ts
// lib/highlighted.ts — no 'use client'
import { defineResource } from '@k8ordo/effects';

export const highlighted = defineResource({
  load: async ({ code, lang }: { code: string; lang: string }) => {
    const response = await fetch(
      `/api/highlight?${new URLSearchParams({ code, lang })}`,
    );
    return (await response.json()) as HighlightedCode;
  },
});
```

```tsx
// components/code.tsx
'use client';

import { useResource } from '@k8ordo/effects';
import { Suspense, useDeferredValue } from 'react';

import { highlighted } from '../lib/highlighted';

function Highlighted({ code, lang }) {
  return <Tokens tokens={useResource(highlighted, { code, lang })} />;
}

export function Code({ code, lang }) {
  const deferredCode = useDeferredValue(code);
  return (
    <Suspense fallback={<Plain code={code} />}>
      <Highlighted code={deferredCode} lang={lang} />
    </Suspense>
  );
}
```

`defineResource({ load })` defines a value that loads in the browser. It is
not a hook and its module carries no `'use client'`, so a definition goes in
any module — one a Server Component imports included, say to `preload` what
`load` will fetch. `useResource(resource, key)` reads it with `use()` in a
Client Component: the component suspends until the value arrives, and a
rejection goes to the nearest error boundary. It needs a `<Suspense>` above
it.

- **Each key loads once.** Every component that reads a key — and every
  render of one — gets the same promise, which is what `use()` needs: a
  promise made during render is new every render and suspends forever. A key
  is anything JSON can write, and two keys that write the same JSON read one
  entry. Entries are kept for the life of the page.
- **The server renders the fallback.** `useResource` asks for the browser
  with `use(browser())`, so the server writes the nearest `<Suspense>`
  fallback into its HTML and `load` runs in the browser alone. That is also
  why a resource is safe to define in a module: on the server, one module-level
  cache would be shared by every request, and one visitor's data would reach
  another's page.
- **`load` reads.** It runs during a render, so it is a `fetch` of a GET
  route or a browser API (`navigator.serviceWorker.ready`, and so on). A
  Server Function is for changes: it updates the framework's state the moment
  it is called — during a render, that is an update of another component
  while rendering — and calls queue one at a time. Data the server can read
  is better read there and passed down as a promise, with no resource at all.
- **A new key keeps the old value on screen** when the key comes from
  `useDeferredValue` (above) or changes inside `startTransition`; otherwise
  the fallback shows while it loads.
- **`resource.refresh(key)` loads a key again**, after a change you know of,
  and every component reading it renders the new value. Call it inside
  `startTransition` to keep the current value on screen until the new one
  arrives; outside a transition, the fallback shows meanwhile. A key nobody
  reads yet starts loading, so `refresh` also loads ahead.

```tsx
const [isPending, startTransition] = useTransition();

<button
  onClick={() => {
    startTransition(async () => {
      await unsubscribe();
      // React does not carry a transition across an `await` yet
      startTransition(() => {
        subscription.refresh(registrationScope);
      });
    });
  }}
  type="button"
>
  Turn off notifications
</button>;
```

A rejected load stays rejected for its key, so every reader shows the error
boundary's fallback. Retrying is `refresh(key)` and resetting the boundary.

## What it guarantees

- **No hydration mismatch.** A value hook returns its server value on the
  server and in the render that hydrates that HTML, and the browser's value
  right after; `useResource` leaves its subtree to the browser.
- **Callbacks are current.** Handlers, `onMessage`, timer callbacks and
  `poll` are the latest render's when they run. Nothing restarts because a
  callback changed.
- **Everything stops with the component.** Listeners, channels, timers and
  polls start when the component mounts and stop when it unmounts; a poll in
  flight is aborted through its `signal`.
- **Mistakes are refused by name.** A negative threshold, delay or poll
  interval throws an error that starts with the hook's name; a key that would
  restart polling every render is a type error.

## Testing

`@k8ordo/effects/testing` exports `resetResources()`, which empties every
resource's cache so the next read loads again. Call it between tests that
read the same resource:

```ts
import { resetResources } from '@k8ordo/effects/testing';
import { afterEach } from 'vitest';

afterEach(() => {
  resetResources();
});
```

The other hooks keep nothing between tests: their listeners, channels and
timers go when the component unmounts. Fake timers (`vi.useFakeTimers()`)
drive `useInterval`, `useTimeout` and `usePolling`'s delays. A browser test
cannot take the network away, so to test `useOnline`, define
`navigator.onLine` and dispatch the event:

```ts
Object.defineProperty(navigator, 'onLine', {
  configurable: true,
  get: () => false,
});
window.dispatchEvent(new Event('offline'));
// afterwards: Reflect.deleteProperty(navigator, 'onLine');
```
