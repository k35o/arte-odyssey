# k8ordo × Next.js

The packages an application adds one at a time — `@k8ordo/ui`,
`@k8ordo/state`, `@k8ordo/i18n`, `@k8ordo/color-scheme`, `@k8ordo/form`, and
`@k8ordo/effects` —
on Next.js's App Router, each set up the way its guide says for an application
outside `@k8ordo/framework`. CI builds it and opens it in Chromium, Firefox, and
WebKit (`src/browser.test.ts`), so a package that stops working under Next.js
fails there.

## What each page shows

| Page           | Packages           | What it does                                                                                                                                                                                                                                            |
| -------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | ui, i18n           | ui components drawn from a Server Component; a toast through `ToastProvider`; ui's built-in text in the locale set's default                                                                                                                            |
| every page     | color-scheme, i18n | `ColorSchemeScript` in `<head>`, `ColorSchemeProvider` and `ToastProvider` in a client `Providers`, which also imports `src/i18n.ts` so the browser defines the locale set                                                                              |
| `/preferences` | state              | a local state; a cookie state read on the server with `parseCookies` over `cookies()`, handed to `useAppState` as `initialCookie`, and written from a Server Action with `cookie()`                                                                     |
| `/products`    | state, form, ui    | a page state read from `searchParams` with `parseUrl`, a GET form whose fields come from `formFields(productsState.url)`, and `<Link>`s built with `productsState.href` under `typedRoutes`                                                             |
| `/contact`     | form, ui, i18n     | `formFields` in a Server Component, `useForm` with `useActionState`, `parseForm` in a Server Action, and constraint messages that are `message()`s                                                                                                      |
| `/effects`     | effects, i18n      | `useOnline` with the server’s value in the HTML, `useWindowEvent`, and a resource whose `load` fetches a GET Route Handler, left to the browser under `<Suspense>`; the page, a Server Component, imports the resource’s module to `preload` that fetch |

`src/i18n.ts` defines the locale set and declares `Register` by hand, since
only `@k8ordo/framework` generates it. Every page renders in the set's default,
`ja`: nothing here makes a URL's locale current on the server.

## Running it

From the repository root:

```bash
pnpm install
pnpm --filter './packages/*' build
pnpm --filter example-nextjs dev
```

| Script           |                                                                                   |
| ---------------- | --------------------------------------------------------------------------------- |
| `pnpm dev`       | Next.js's dev server (Turbopack)                                                  |
| `pnpm build`     | A production build                                                                |
| `pnpm test`      | Build, serve it with `next start` behind HTTPS, and open it in each engine        |
| `pnpm typecheck` | `next typegen`, then `tsc`                                                        |
| `pnpm check`     | Lint and format check; reads `.next/types/`, so build or run `next typegen` first |

The test serves the build over HTTPS because the Cookie Store API always marks
the cookie it writes `Secure`, and WebKit drops a `Secure` cookie on
`http://localhost`. `TEST_BROWSER=<engine>` narrows it to one engine.

## Styles

Tailwind CSS 4 through PostCSS. `src/app/globals.css` imports Tailwind, then
`@k8ordo/ui/tailwind.css`, which maps the design tokens onto Tailwind's theme
(`bg-bg-base`, `text-fg-mute`). A project without Tailwind imports
`@k8ordo/ui/styles.css` instead — see `examples/ui-css-modules`.
