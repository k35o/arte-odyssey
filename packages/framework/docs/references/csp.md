# Content Security Policy

The framework writes a `Content-Security-Policy` on every page, in either
mode, and the application adds to it. The framework's own policy allows the
scripts the framework writes and nothing more: the inline scripts it puts
into the HTML — the payload for hydration, and React's own — and its module
script. No plugin (`object-src 'none'`) and no `<base>` (`base-uri
'none'`) are allowed. Styles are left alone, so a component's `style`
attribute applies; where the application restricts them, the framework
lets in the one `<style>` it writes into `<head>`, empty, which keeps the
Server Components' stylesheets before the client components'
([How a page is sent](routing.md#how-a-page-is-sent)).

How the framework allows its own depends on the mode: a nonce per answer
under `mode: 'server'`, a hash in a file under `mode: 'static'`.

## What the application adds

`csp` in `framework()` takes directives and their sources
(`ContentSecurityPolicy`), in either mode. Each is laid over the framework's
policy: the sources of both, each once, and a directive the framework does
not write is written as given.

```ts
// vite.config.ts
import { framework } from '@k8ordo/framework/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    framework({
      mode: 'server',
      csp: {
        'img-src': ["'self'", 'https://images.example.com'],
        'connect-src': ["'self'", 'https://api.example.com'],
      },
    }),
  ],
});
```

Adding is the one way to change it. A source of the framework's policy is
not taken out, and `'none'` stays only where nothing is added. The policy is
the framework's to write: `responseHeaders().set('content-security-policy',
…)` throws, naming `framework({ csp })`. A source that is not one — two
separated by a space, an empty string — and a directive name that is not
one are refused when the config loads.

## Server mode: a nonce per answer

Server mode only. Every answer is signed with a nonce of its own, and the
policy the framework writes on a page names it:

```
script-src 'nonce-…' 'strict-dynamic'; object-src 'none'; base-uri 'none'
```

The framework's module script carries the nonce as well, so under
`'strict-dynamic'` it loads the rest of the client. `nonce()` from
`@k8ordo/framework/server` reads the same value anywhere the request is
being answered, the render included — signing a script is not writing the
response — and throws outside one: a layout or a page signs a script of its
own with it, and the policy allows it with nothing added. A nonce is worth
something only while it is new: an answer that carries one is not one to
keep in a shared cache.

Under `vite dev` the policy also allows `'unsafe-eval'`, since React's
development build calls `eval()` to show a Server Component's stack in the
browser's console. A production build does not.

Where `csp` restricts style elements — `style-src-elem`, `style-src`, or
`default-src` — the framework adds the answer's nonce there (making
`style-src` from `default-src`), for its own `<style>`. Under `vite dev`
it adds `'unsafe-inline'` instead, since Vite adds each stylesheet as a
`<style>` of its own, which nothing signs; a hash or a nonce in what `csp`
adds there would turn that off. React, signing styles with the nonce, writes a `<style>` with `href` and
`precedence` into the HTML only when it carries the same nonce: give one a
Server Component renders `nonce={nonce()}`. One a client component renders
cannot read it, and is left out of the HTML.

The policy is on a page's HTML. What else answers — a `route.ts`, a file of
the build — carries what `framework({ headers })` declares, a
`Content-Security-Policy` there included.

## Static mode: hashes in a `<meta>`

Static mode only. A file cannot carry a nonce — everyone reads the same
one — so the build names what the framework signed by hash, and leaves no
nonce in what it writes. Each page gets its policy in a
`<meta http-equiv="Content-Security-Policy">` first in its `<head>` after
the `<meta charSet>` (a browser looks for the encoding only in the first
1024 bytes, which a policy naming many hashes outgrows):

```
script-src 'self' 'sha256-…'; object-src 'none'; base-uri 'none'
```

The hashes of that page's framework scripts are added wherever a script
element is decided — `script-src`, and `script-src-elem` when the
application adds one. Where `csp` restricts style elements, the
framework's empty `<style>` is named by hash the same way — in
`style-src-elem`, `style-src`, or `style-src` made from `default-src` —
unless the policy lets it in already with `'unsafe-inline'`: a hash beside
that would turn `'unsafe-inline'` off for every `style` attribute as well.

An inline script of the application's is allowed by its hash in `csp`:
`scriptHash(text)` from `@k8ordo/framework/vite` resolves to the source,
`'sha256-…'`, for the text its `<script>` is given
([A script of the application's that runs before the first paint](#a-script-of-the-applications-that-runs-before-the-first-paint));
any other inline script on the page — one that reached it from content — is
refused. The framework's module script is allowed by where it comes from
(`'self'`), since nothing in a file can sign it, which is why a `csp` with
`'strict-dynamic'` is refused under this mode. So are `frame-ancestors`,
`report-uri` and `sandbox`, which a `<meta>` ignores: set those as headers
at the host. And `report-to`: the endpoint it names is defined only by a
`Reporting-Endpoints` response header, so set a policy that reports as a
header at the host. That header cannot carry the hashes the build adds page
by page, and a script runs only where every policy allows it: wherever the
header decides a script element — `script-src` (`default-src` without it)
and `script-src-elem` — allow `'self'` and `'unsafe-inline'` with no hash or
nonce beside them (either turns `'unsafe-inline'` off). The `<style>`'s hash
is the same on every page —
`'sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU='`, an empty one's —
so a header that restricts styles can name it. There is no `nonce()` for
this mode: what an application signed with it would land in the file, and
make every build differ.

Under `vite dev` there is no file: the page is answered as a server answers
it, and carries the policy as a header, with the nonce, `'unsafe-eval'`, and
what `csp` adds.

A `fallback.tsx`'s shell draws its page in the browser from data the
browser fetches
([Values the build did not write](params.md#values-the-build-did-not-write)),
so a `csp` that restricts `connect-src`, or `default-src` in its place,
names the API's origin there:
`'connect-src': ["'self'", 'https://api.example.com']`.

## A script of the application's that runs before the first paint

A preference only the browser applies — a density kept with
`@k8ordo/state`'s `defineLocalState`, say — reaches `<html>` before the
first paint through an inline script in the root layout's `<head>`, which
reads the stored value with `inlineRead()`
([Routing](routing.md#how-a-page-is-sent) says why `<head>`). Write it the
way `@k8ordo/color-scheme` writes its own, under either mode — the
framework places that one itself
([What the framework places](routing.md#what-the-framework-places)):

- **A `'use client'` component, not a `<script>` in the layout.** The text of
  a `<script>` a Server Component renders goes into every page's payload —
  each `.rsc`, and the copy written into the HTML for hydration — though a
  script that arrives with a navigation never runs. A client component's
  payload carries only its props, and the server render and hydration both
  build the text from its module.
- **The nonce as a prop.** The root layout passes `nonce()` under server
  mode. Under static mode it passes nothing, and `csp` adds the hash of the
  same text, `scriptHash(densityScript)`, which a module without a directive
  exports for both the component and `vite.config.ts`.

```ts
// src/lib/density-script.ts
import { densityState } from '../state';

export const densityScript = `(() => {
  const s = ${densityState.inlineRead()};
  if (s && s.density === 'compact') {
    document.documentElement.dataset.density = 'compact';
  }
})();`;
```

```tsx
// src/components/density-script.tsx
'use client';

import { densityScript } from '../lib/density-script';

export function DensityScript({ nonce }: { nonce?: string }) {
  return <script nonce={nonce}>{densityScript}</script>;
}
```

```tsx
// src/routes/layout.tsx — server mode; under static mode, no nonce
<head>
  <DensityScript nonce={nonce()} />
</head>
```

```ts
// vite.config.ts — static mode
import { framework, scriptHash } from '@k8ordo/framework/vite';
import { defineConfig } from 'vite';

import { densityScript } from './src/lib/density-script';

export default defineConfig({
  plugins: [
    framework({
      mode: 'static',
      site: 'https://example.com',
      csp: { 'script-src': [await scriptHash(densityScript)] },
    }),
  ],
});
```

`scriptHash()` hashes the text as it is, so give it the very string the
`<script>` is given: a character more or less, a space included, is another
script, and the policy refuses it. A line break counts as the browser parses
the page, a CR LF as one LF, so a text read from a file checked out with
CR LF hashes as the script that runs.

The script changes `<html>` before React hydrates it, so `<html>` carries
`suppressHydrationWarning`.
