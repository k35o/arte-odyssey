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
after hydration and hands `useColorScheme()` the scheme on screen, the
visitor's choice, and the way to change it. Given the application's
colours, the two keep the browser's own UI — `<meta name="theme-color">` —
on the same scheme.

A toggle, from any client component under the provider (the setup is
below):

```tsx
'use client';

import { useColorScheme } from '@k8ordo/color-scheme';

export function SchemeToggle() {
  const [{ scheme }, update] = useColorScheme();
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

`scheme` is what is on screen, and `update` stores the visitor's choice;
the provider moves the class on `<html>`, here and in every other tab.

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
- **Where the preference lives.** That is `@k8ordo/state`'s: the
  preference is a local state this package defines and keeps to itself,
  and `useColorScheme()` hands out that state's own `update`, so the
  localStorage key and the row's JSON are never spelled here.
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
components          useColorScheme() → [{ scheme, preference }, update]
```

## Setup

Define the scheme once, in a module of its own:

```ts
// src/color-scheme.ts
import { defineColorScheme } from '@k8ordo/color-scheme';

export const colorScheme = defineColorScheme();
```

Under `@k8ordo/framework` that is all: the framework finds
`src/color-scheme.ts`, as it finds `src/i18n.ts`, puts the script first in
`<head>` — signed for the page's Content-Security-Policy — and the provider
around everything, and hydrates the root layout's `<html>` with
`suppressHydrationWarning`. The root layout writes none of it. Elsewhere,
hand that definition to both pieces in the root layout — a Server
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
the stylesheets it hoists into `<head>` ahead of what the layout put there;
`@k8ordo/framework` puts the script it places ahead of them. Without the
framework, check the HTML your server sends: the script has to come before
the first `<link rel="stylesheet">` and `<style>`.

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

Under `@k8ordo/framework` there is nothing to do: the script it places is
signed with the answer's nonce under a server and named by hash in a file,
in the policy the framework writes. Elsewhere, `nonce` puts the answer's
nonce on it:

```tsx
<ColorSchemeScript nonce={nonce} scheme={colorScheme} />
```

`colorSchemeScriptHash(colorScheme)` resolves to its hash as a CSP source,
`'sha256-…'`, for a policy that allows it by what it is — a static file,
which cannot carry a nonce, or a header that names none. Pass it the
definition the script is given: the script carries its default and its
colours, so the hash depends on them. The module that defines the scheme is
the one the layout and the policy both import, so the two cannot drift
apart:

```ts
import { colorSchemeScriptHash } from '@k8ordo/color-scheme';

import { colorScheme } from './src/color-scheme';

const policy = `script-src 'self' ${await colorSchemeScriptHash(colorScheme)}`;
```

Compute the hash where the policy is written, every time, rather than
copying its value: the script's text is the installed version's, and an
update may change it.

## Reading and changing it

`useColorScheme()` returns `[{ scheme, preference }, update]` from the
provider above it, shaped like `useState`: what is read, then how to
change it.

- `scheme` is the scheme on screen, `'light' | 'dark'` — the visitor's
  choice, else the definition's default, else the system's answer.
- `preference` is what the visitor chose, `'light' | 'dark' | undefined`;
  `undefined` is nothing chosen.
- `update` is `@k8ordo/state`'s update of the stored preference, as
  `useAppState` hands it out: `update({ preference: 'dark' })` stores a
  choice, `update({ preference: undefined })` stores none, so the default
  applies again, and `update((current) => …)` builds the patch from the
  current choice. It returns the state's `{ committed, finished }` handle.

There is no setter of this package's own beside it: the preference is a
local state, and the provider subscribes to the store `update` writes, so a
write from any switcher re-resolves there, and from there in every other
tab.

The toggle at the top stores the scheme that is not on screen. A three-way
switcher shows nothing chosen as "system", and stores `undefined` for it:

```tsx
'use client';

import { useColorScheme } from '@k8ordo/color-scheme';

export function SchemeSwitcher() {
  const [{ scheme, preference }, update] = useColorScheme();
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

| What                     | What it is                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `scheme`                 | `'light' \| 'dark'` — what is on screen.                                                        |
| `preference`             | `'light' \| 'dark' \| undefined` — what the visitor chose; `undefined` is nothing chosen.       |
| `update({ preference })` | Stores a choice; `update({ preference: undefined })` stores none, so the default applies again. |

`useColorScheme` reads the provider and touches nothing else, and the
provider is the one place that decides, so a switcher and a preview agree.
It throws when no provider is above it:
`useColorScheme: no <ColorSchemeProvider> above it — put one in the root
layout, inside <body>`.

## Where it is stored

The preference is an `@k8ordo/state` local state under the key
`color-scheme`, so the localStorage key is `k8ordo-state:color-scheme`.
It has one field, which has no default, so an absent value reads as
`undefined`:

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
`defaultPreference` later moves every visitor who never chose. The
definition is the package's own, not an export: `useColorScheme()` is the
one way in.

- **Before the first paint, in a script of your own.** Read the class, not
  the row: by the time an inline script after `ColorSchemeScript` in
  `<head>` runs, `document.documentElement.classList.contains('dark')` is
  the scheme the page will paint — the stored choice, the default and the
  system already resolved.
- **Other preferences beside it.** A display preference of the
  application's own is a `defineLocalState` under another key, in a module
  without `'use client'`. One the server has to act on belongs in a cookie
  instead; `@k8ordo/framework`'s guide
  (`node_modules/@k8ordo/framework/docs/GUIDE.md`, "Preferences") sets out
  which preference goes where.
- **The key `color-scheme` is taken.** `@k8ordo/state` keeps one store per
  kind and key, so a `defineLocalState('color-scheme', …)` of the
  application's own shares this package's store and its stored row — its
  writes move the scheme on screen, and a choice reads back through its
  fields. Nothing refuses it: a dev server that re-evaluates a module
  defines the same key again, and `@k8ordo/state` cannot tell that from a
  second definition. Treat the key as a global name, and give every local
  state of the application's own another one. A session state, a cookie
  state or a page state under `color-scheme` is a different kind, and a
  place of its own.

## What it guarantees

- **No flash.** The script runs before the first paint and reads the same
  row the provider writes; a dark page loads dark. That holds while the
  script comes before every stylesheet in the HTML as sent, which
  `@k8ordo/framework` ensures for the script it places (see "Setup"). It is an inline script, so a Content-Security-Policy that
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
preference through the hook's `update`, as a component does.
Leave `ColorSchemeScript` out: React never executes an inline `<script>` it
creates in the browser (in development it logs an error saying so), so the
class a test sees is the one the provider's effect wrote. Without the
script there is no theme-color `<meta>` either, and the provider writes
none.
