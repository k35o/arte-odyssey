# @k8ordo/color-scheme

The colour-scheme axis of an application, owned. The visitor's preference —
light, dark, or nothing, which follows the default (the system unless told
otherwise) — lives in localStorage through `@k8ordo/state`; one rule resolves
it against `prefers-color-scheme`; the result is the `dark` class on `<html>`,
put there by an inline script before the first paint and kept there after
hydration. The application defines its scheme once, with `defineColorScheme`,
and hands that definition to a script in `<head>` and a provider in `<body>`;
one hook reads the scheme on screen and the visitor's choice, and changes
that choice through `@k8ordo/state`. `@k8ordo/ui`'s tokens read the
class; Tailwind's `dark:` does too once the stylesheet declares
`@custom-variant dark (&:where(.dark, .dark *));` — `@k8ordo/ui/tailwind.css`
already does.

Like every [k8ordo](https://ordo.k8o.me) package it assumes React 19 and Server
Components, uses only what has reached Baseline newly available, and ships no
polyfills or legacy fallbacks.

- **Documentation**: https://ordo.k8o.me/color-scheme
- **Design guide**: [docs/GUIDE.md](docs/GUIDE.md) — shipped inside this package

## Installation

```bash
npm install @k8ordo/color-scheme @k8ordo/state
# or
pnpm add @k8ordo/color-scheme @k8ordo/state
```

## Peer Dependencies

<!-- peers -->

| Package         | Version | Required | Needed for                                |
| --------------- | ------- | -------- | ----------------------------------------- |
| `@k8ordo/field` | ^5.0.0  | yes      | the declaration of the stored preference  |
| `@k8ordo/state` | ^5.0.0  | yes      | where the preference lives (localStorage) |
| `react`         | ≥19.3.0 | yes      | the provider and the hook                 |
| `typescript`    | ≥7.0.0  | optional | the shipped type declarations             |
| `@types/react`  | ≥19.3.0 | optional | the shipped type declarations             |

<!-- /peers -->

## Quick Start

Define the scheme once, in a module of its own:

```ts
// src/color-scheme.ts
import { defineColorScheme } from '@k8ordo/color-scheme';

export const colorScheme = defineColorScheme();
```

Under `@k8ordo/framework` that is all: the framework finds
`src/color-scheme.ts`, puts the script first in `<head>`, ahead of every
stylesheet, and the provider around everything. Elsewhere, the script goes in
the root layout's `<head>` ahead of every stylesheet, and the provider inside
`<body>`, around everything, both given that definition:

```tsx
// src/routes/layout.tsx — a Server Component
import { ColorSchemeProvider, ColorSchemeScript } from '@k8ordo/color-scheme';

import { colorScheme } from '../color-scheme';

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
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

A toggle reads the scheme on screen and stores the visitor's preference:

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

`useColorScheme()` returns `[{ scheme, preference }, update]`: `scheme` is what
is on screen, `'light' | 'dark'`, and `preference` is what the visitor chose —
`undefined` while nothing is chosen. `update` is `@k8ordo/state`'s update of
that choice, and `update({ preference: undefined })` stores none, so the
definition's default applies again. That default is the system unless
told otherwise: `defineColorScheme({ defaultPreference: 'dark' })` starts every
visitor dark until they choose.

The browser's own UI — the address bar, the status bar — follows the same
scheme once the definition is given the colours: the script writes the
`<meta name="theme-color">` itself, and the provider keeps them in step.

```ts
export const colorScheme = defineColorScheme({
  themeColor: { light: '#ffffff', dark: '#18181b' },
});
```

## AI Agent Documentation

The docs ship **inside the package**, so an agent always reads the exact
version you installed — there is no snapshot to copy or re-sync on upgrade.

Point your agent at them once by pasting this into your project's `CLAUDE.md` /
`AGENTS.md`:

```markdown
Use `@k8ordo/color-scheme` for light and dark mode. Before touching the
colour scheme, read `node_modules/@k8ordo/color-scheme/docs/GUIDE.md`. The
scheme is defined once with `defineColorScheme()` in `src/color-scheme.ts`,
exported as `colorScheme`. Under `@k8ordo/framework` nothing else is written:
the framework places the script and the provider. Elsewhere, that one
definition goes to `<ColorSchemeScript scheme>` in the root layout's
`<head>` and to `<ColorSchemeProvider scheme>` around everything inside its
`<body>`, with `suppressHydrationWarning` on `<html>`. Components read the
scheme on screen and the visitor's preference, and change the preference,
with `const [{ scheme, preference }, update] = useColorScheme()`. Never toggle
the `dark` class, query `prefers-color-scheme` for the scheme, or write the
stored row yourself — the provider owns the first two, and `update` from
`useColorScheme()` is the one way to change the preference. Tests call
`resetColorScheme()` from `@k8ordo/color-scheme/testing` between cases.
```

What each surface gives an agent:

| Surface                    | Where                                             |
| -------------------------- | ------------------------------------------------- |
| Design guide (entry point) | `node_modules/@k8ordo/color-scheme/docs/GUIDE.md` |
| Docs index for LLMs        | `docs/llms.txt` · https://ordo.k8o.me/llms.txt    |
| Markdown twin on the web   | https://ordo.k8o.me/color-scheme/docs/GUIDE.md    |

## License

MIT License - see [LICENSE](https://github.com/k35o/k8ordo/blob/main/LICENSE) for details.
