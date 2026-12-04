# @k8ordo/color-scheme

The colour-scheme axis of an application, owned.

A visitor's colour scheme is three things that have to agree: what they
asked for, what the system says, and what is on screen. This package keeps
the first in localStorage (through `@k8ordo/state`), reads the second from
`prefers-color-scheme`, and resolves both into the third — the `dark` class
on `<html>`, which `@k8ordo/ui`'s tokens read, and Tailwind's `dark:` too
once the stylesheet declares `@custom-variant dark (&:where(.dark, .dark *));`
(`@k8ordo/ui/tailwind.css` already does). The application defines its
scheme once, with `defineColorScheme`, and hands that one definition to two
pieces: `<ColorSchemeScript>`, an inline script in `<head>`, puts the class
there before the first paint, and `<ColorSchemeProvider>` keeps it right
after hydration and hands a hook the scheme on screen. Given the
application's colours, the two keep the browser's own UI —
`<meta name="theme-color">` — on the same scheme.

Like every k8ordo package it assumes React 19 and Server Components, uses
only what has reached Baseline newly available, and ships no polyfills or
legacy fallbacks.

## What it does not own

- **The colours.** Which colour `dark` means is the stylesheet's business —
  `@k8ordo/ui`'s tokens, or any other that reads the class — and the
  browser's own UI is painted in colours the application gives (see "The
  browser's own UI"). The CSS `color-scheme` property (form controls,
  scrollbars) is the stylesheet's too: this package never
  sets it; `@k8ordo/ui`'s stylesheet does, next to its tokens (`light`, and
  `dark` under `.dark`), and a stylesheet of your own declares it beside its
  colours. Declare it by the class, not as `light dark`: that lets the
  browser pick by `prefers-color-scheme`, and the scrollbars would disagree
  with what the visitor chose.
- **Contrast.** `prefers-contrast: more` and `forced-colors: active` are
  settings the visitor makes in the OS, not something an application stores
  or toggles, so neither is a preference here. `@k8ordo/ui`'s stylesheet
  follows both on its own, in either scheme: its high-contrast values are
  declared once, on `:root` inside `@media (prefers-contrast: more)`, each as
  a `light-dark()` pair, and the pair resolves by the `color-scheme` the
  stylesheet sets from the class. A visitor who chose dark and asks the OS
  for more contrast gets the dark high-contrast values. A stylesheet of your
  own does the same: `light-dark()` pairs under the media query, with
  `color-scheme` declared by the class.
- **Where the preference lives.** That is `@k8ordo/state`'s
  `defineLocalState`; this package declares one, `colorSchemeState`, and
  the visitor's preference is read and changed through it like any other
  state, so the localStorage key and the row's JSON are never spelled here.
- **A guess on the server.** No cookie, no header: a server render shows
  the definition's default (`light`, when that default is `'system'`), and
  the inline script is what makes the first paint right.

## The shape of it

```
color-scheme.ts     defineColorScheme({ defaultPreference?, themeColor? }) → colorScheme
                        │ one definition, plain data
routes/layout.tsx   <head><ColorSchemeScript scheme={colorScheme} /></head>
                        │ runs before the stylesheets → class on <html> (+ theme-color <meta>) before the first paint
                    <body><ColorSchemeProvider scheme={colorScheme}>{children}</ColorSchemeProvider></body>
                        │ reads the store + the system → keeps the class (+ the <meta>) in step
components          useColorScheme() → 'light' | 'dark'
                    useAppState(colorSchemeState) → [{ preference }, update]
```

## Setup

Define the scheme once, in a module of its own:

```ts
// src/color-scheme.ts
import { defineColorScheme } from '@k8ordo/color-scheme';

export const colorScheme = defineColorScheme();
```

Then hand that definition to both pieces in the root layout — a Server
Component: the script in `<head>`, and the provider inside `<body>`, around
everything:

```tsx
// src/routes/layout.tsx
import { ColorSchemeProvider, ColorSchemeScript } from '@k8ordo/color-scheme';
import type { ReactNode } from 'react';

import { colorScheme } from '../color-scheme';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript scheme={colorScheme} />
      </head>
      <body>
        <ColorSchemeProvider scheme={colorScheme}>
          {children}
        </ColorSchemeProvider>
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` on `<html>`, because the script adds a class the
server did not render — that difference is the point, not a mistake.

`defineColorScheme` returns plain data — a frozen
`{ kind: 'color-scheme', defaultPreference, themeColor? }`, typed
`ColorSchemeDefinition` — because `ColorSchemeScript` and
`ColorSchemeProvider` are client components, and the root layout passes it
to them as a prop. It takes two options, both optional:

| Option              | What it is                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `defaultPreference` | `'light' \| 'dark' \| 'system'` — what applies while the visitor has chosen nothing. `'system'` when omitted. |
| `themeColor`        | `{ light, dark }` — the colour the browser paints its own UI in, per scheme (see "The browser's own UI").     |

An option it cannot use throws where the definition is made, not later in
a render: `defineColorScheme: defaultPreference is 'light', 'dark' or
'system', not "auto"`, or `defineColorScheme: themeColor needs a colour for
both light and dark`.

The script has to come before every stylesheet in the HTML as sent. A
script after a stylesheet waits for it to load, and the browser may paint
the page in the meantime — light, for a visitor who gets dark. React writes
the stylesheets it hoists into `<head>` ahead of what the layout put there,
and `@k8ordo/framework` moves the inline scripts of the `<head>` back in
front of them, so under the framework the layout above is all it takes.
Without the framework, check the HTML your server sends: the script has to
come before the first `<link rel="stylesheet">` and `<style>`.

Nothing else is required: the first paint is right, and a visitor who
never chooses follows the system, in either direction, for as long as the
page is open. To start every visitor somewhere other than the system, give
the definition a default: `defineColorScheme({ defaultPreference: 'dark' })`.
The script applies it before the first paint and the provider after
hydration, and since both are handed the same definition, a visitor who
never chose sees the same scheme before and after the page hydrates. A
definition made per call is fine where the default has to vary — a
Storybook decorator that renders the provider under each scheme, say.

### The browser's own UI

The address bar and the status bar are painted in the colour of
`<meta name="theme-color">`. A pair of them under
`media="(prefers-color-scheme: …)"` follows the system, not the visitor:
with the system on light and dark chosen, the browser's UI stays light
around a dark page. Give the definition the colours instead — the page's
background in each scheme, usually — and write no theme-color `<meta>` of
your own:

```ts
// src/color-scheme.ts
export const colorScheme = defineColorScheme({
  themeColor: { light: '#ffffff', dark: '#18181b' },
});
```

The script writes one `<meta name="theme-color">` for each scheme, at the
same moment it puts the class on. While the scheme is the system's — the
visitor chose nothing and the default is `'system'` — each sits under its
own `prefers-color-scheme`, so the browser follows the system by itself, as
it changes. Once something pins the scheme — a choice, or a default of
`'light'` or `'dark'` — that scheme's colour applies whatever the system
says. The provider keeps the two in step after hydration
(`update({ preference: undefined })` hands them back to the system): it
changes their `media`, never their `content`, and writes none of its own.

The script writes them, rather than the page, because React writes every
`<meta>` it renders after the stylesheets, where the script, which runs
ahead of them, cannot reach. A theme-color `<meta>` of the page's own comes
after the script's and never applies, so leave it out. Without the script —
blocked by a policy, or never rendered — there is no theme colour at all.

### Under a Content-Security-Policy

`ColorSchemeScript` is an inline script, so a policy that restricts scripts
has to allow it, by nonce or by hash. Blocked, it costs the first paint and
the theme colour: the provider's effect still writes the class after
hydration, but until then `<html>` has no `dark` class and the page is
painted light, so a visitor who gets dark — by choice or by a `'dark'`
default — sees the flash the script exists to prevent; and the theme-color
`<meta>` are never written. Do not reach for `'unsafe-inline'`,
which allows every inline script that reaches the page; name this one.

`nonce` puts the answer's nonce on it — in `@k8ordo/framework`'s server
mode, `nonce()` from `@k8ordo/framework/server`, which the render may read
(signing a script is not writing the response):

```tsx
<ColorSchemeScript nonce={nonce()} scheme={colorScheme} />
```

`colorSchemeScriptHash(colorScheme)` resolves to its hash as a CSP source,
`'sha256-…'`, for a policy that allows it by what it is — the `csp` option
of its static mode, whose files cannot carry a nonce, or a header that names
none. Pass it the definition the script is given: the script carries its
default and its colours, so the hash depends on them. The module that
defines the scheme is the one the layout and the config both import, so
the two cannot drift apart:

```ts
// vite.config.ts
import { colorScheme } from './src/color-scheme';

framework({
  mode: 'static',
  site: 'https://example.com',
  csp: {
    'script-src': ["'self'", await colorSchemeScriptHash(colorScheme)],
  },
});
```

Compute the hash where the policy is written, every time, rather than
copying its value: the script's text is the installed version's, and an
update may change it.

## Reading and changing it

Two things are read, from two places. `useColorScheme()` returns the scheme
on screen, `'light' | 'dark'` — the visitor's choice, else the definition's
default, else the system's answer — from the provider above it. The
visitor's preference is `colorSchemeState`, an `@k8ordo/state` local state:
`useAppState(colorSchemeState)` reads it and changes it, from any client
component, through the same store the provider subscribes to
(`@k8ordo/state` keeps one per key).

A toggle reads the scheme on screen and stores the other one:

```tsx
'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';

export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);
  return (
    <button
      onClick={() => {
        update({ preference: scheme === 'dark' ? 'light' : 'dark' });
      }}
      type="button"
    >
      {scheme === 'dark' ? 'light mode' : 'dark mode'}
    </button>
  );
}
```

A three-way switcher shows nothing chosen as "system", and stores
`undefined` for it:

```tsx
'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';

export function SchemeSwitcher() {
  const scheme = useColorScheme();
  const [{ preference }, update] = useAppState(colorSchemeState);
  return (
    <select
      onChange={(event) => {
        const next = event.currentTarget.value;
        update({
          preference: next === 'light' || next === 'dark' ? next : undefined,
        });
      }}
      value={preference ?? 'system'}
    >
      <option value="system">system ({scheme})</option>
      <option value="light">light</option>
      <option value="dark">dark</option>
    </select>
  );
}
```

| What                                    | What it is                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `useColorScheme()`                      | `'light' \| 'dark'` — what is on screen.                                                        |
| `preference`, from `useAppState`        | `'light' \| 'dark' \| undefined` — what the visitor chose; `undefined` is nothing chosen.       |
| `update({ preference })`, from the same | Stores a choice; `update({ preference: undefined })` stores none, so the default applies again. |

`useColorScheme` reads the provider and touches nothing else, and the
provider is the one place that decides, so a switcher and a preview agree.
It throws when no provider is above it:
`useColorScheme: no <ColorSchemeProvider> above it — put one in the root
layout, inside <body>`.

## Where it is stored

`colorSchemeState` is the `defineLocalState` definition itself — key
`color-scheme`, so the localStorage key is `k8ordo-state:color-scheme`
(`colorSchemeState.storageKey`) — with one field, which has no default, so
an absent value reads as `undefined`:

```ts
defineLocalState('color-scheme', {
  fields: { preference: field.enum(['light', 'dark']) },
});
```

| When                                | The stored row                    |
| ----------------------------------- | --------------------------------- |
| Never chose                         | no row (`getItem` returns `null`) |
| `update({ preference: 'dark' })`    | `{"preference":"dark"}`           |
| `update({ preference: 'light' })`   | `{"preference":"light"}`          |
| `update({ preference: undefined })` | `{}`                              |

The default is never stored, so changing the definition's
`defaultPreference` later moves every visitor who never chose.

- **Before the first paint, in a script of your own.**
  `colorSchemeState.inlineRead()` is a JavaScript expression that evaluates
  to the stored object, or `null`. The fields do not run there, so check
  each value.
- **Other preferences beside it.** A display preference of the
  application's own is a `defineLocalState` under another key, in a module
  without `'use client'`. Never define another `'color-scheme'`: stores are
  shared by key, and the two definitions would fight over one row. One the
  server has to act on belongs in a cookie instead; `@k8ordo/framework`'s
  guide (`node_modules/@k8ordo/framework/docs/GUIDE.md`, "Preferences") sets
  out which preference goes where.

## What it guarantees

- **No flash.** The script runs before the first paint and reads the same
  row the provider writes; a dark page loads dark. That holds while the
  script comes before every stylesheet in the HTML as sent, which
  `@k8ordo/framework` ensures for a script in the root layout's `<head>`
  (see "Setup"). It is an inline script, so a Content-Security-Policy that
  restricts scripts has to allow it (see "Under a Content-Security-Policy").
- **The script and the provider cannot disagree.** Both are handed the one
  definition, so the default the first paint applies is the default the
  provider applies after hydration.
- **The browser's UI agrees.** Given `themeColor`, the theme-color
  `<meta>` are written with the class and show the scheme on screen: the
  pinned scheme's colour once a choice or a default pins it, the system's
  while nothing does. The hydration render leaves them as the script wrote
  them, as it does the class.
- **Nothing chosen follows the default, and a `'system'` default follows
  the system.** A visitor who never chose is never pinned to what the
  system said on their first visit, and a row that is not a JSON object, or
  whose `preference` is not `'light'` or `'dark'`, reads as nothing chosen;
  no other field in the row is read.
- **The server renders the default** (`light` when that default is
  `'system'`: a server has no system to ask), and the provider corrects
  itself on hydration without touching the document: the render that
  hydrates reads the server's guesses and writes nothing, and the render
  that follows reads the store and writes what the script already put
  there. Until then the HTML shows the default — a switcher's icon, say —
  which is the one thing no server can know; a component that must not
  show it even for a moment says so with React's `use(browser())` under a
  `<Suspense>`.
- **Tabs agree.** The preference propagates across tabs through the
  `storage` event, as any `@k8ordo/state` local state does. That event
  never reaches the tab that wrote, so a `localStorage.setItem` on the row
  in the same tab goes unnoticed until a reload: change it through
  `update`.
- **Blocked storage still renders.** A browser that blocks site data cannot
  store a choice. The script and the provider both apply the definition's
  `defaultPreference`, and a choice made with `update` stays in memory
  until the next load.

## Testing

Under a browser, call `resetColorScheme()` from
`@k8ordo/color-scheme/testing` between tests, once what the last test
rendered is unmounted. It puts the document back as a first visit finds
it: the stored row, the `dark` class on `<html>` and the theme-color
`<meta>` the script wrote go, and `@k8ordo/state`'s registry is emptied —
the preference's store lives there, so every other state's store goes with
it, as `resetStateRegistry()` would. Render the hook under
`<ColorSchemeProvider scheme={defineColorScheme()}>` (a `wrapper`) — with
`{ defaultPreference: 'dark' }` to test a default — and change the
preference through `useAppState(colorSchemeState)`, as a component does.
Leave `ColorSchemeScript` out: React never executes an inline `<script>` it
creates in the browser (in development it logs an error saying so), so the
class a test sees is the one the provider's effect wrote. Without the
script there is no theme-color `<meta>` either, and the provider writes
none.
