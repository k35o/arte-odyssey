# Agent guide — packages/field

`@k8ordo/field` — a value declared once: its kind, its constraints, its
default, and the words a form shows when it refuses one, as plain data that
the `@k8ordo/*` packages read for their own places. `@k8ordo/state` takes
declarations for its places, `@k8ordo/form` for a form's fields, and
`@k8ordo/framework` for a route's params and the environment; each takes this
package as a required peer and exports no `field` of its own, so an
application imports `field` from here alone. `@k8ordo/color-scheme` declares
its stored preference with it, `@k8ordo/i18n` builds its `[locale]` params
declaration with it, the framework's engine reads declarations with it, and
`@k8ordo/router` names its types for `ParsedParams` — each a required peer
too. It imports no other `@k8ordo/*` package (`pnpm check:principles` holds
that). The shared discipline (Baseline newly available only) is in the
repository root's [`CLAUDE.md`](../../CLAUDE.md).

User-facing documentation is in [`docs/GUIDE.md`](docs/GUIDE.md), with
[`references/kinds.md`](docs/references/kinds.md) and
[`references/reading.md`](docs/references/reading.md) behind it, shipped
inside the npm package.

It is neither a concern package nor the foundation: it is the vocabulary both
declare with, below them. Nor is it `@k8ordo/contracts`: that package holds
what two members agree on only when they are combined, while a declaration is
made and read by one package on its own.

## Commands

```bash
pnpm test          # unit (node)
pnpm build         # vp pack
pnpm typecheck
pnpm check         # check:write to auto-fix
```

## The invariants

- **A declaration is plain, frozen data, and only a builder makes one.**
  `field.integer({ min: 1, default: 1 })` returns
  `{ '~kind': 'integer', min: 1, default: 1 }`. The `~kind` key keeps a
  hand-written object out: nobody types it, and the builders' types are the
  only ones that carry the value type (`~types`, never set, as Standard
  Schema's `types`). Being data, a declaration one package was handed is
  read by another — a form reads a state's url declaration — and nothing
  compares identities, so a second copy of this package in a bundle changes
  nothing.
- **The types refuse what they can, and the builder refuses the rest by
  name.** Each builder's options are a closed object type, so an option the
  kind does not take is an excess-property error at that key; an enum's
  default is typed by its values; no `as const` is ever needed, because the
  builders take their arguments as `const` type parameters. At run time
  `define` refuses an unknown option, `min` above `max`, an enum with no
  values or a repeated one, a pattern the `v` flag rejects, and a default
  the declaration's own constraints refuse — each as `field.<kind>: …`.
- **One builder; each package refuses what its place cannot hold.** `field`
  has every kind and option (`password`, `file`, `required`,
  `messages`). The builders' return types keep `required: true`,
  `messages` and a `boolean`'s `default: true` as given (the marks), and
  otherwise leave `required` and `messages` out of the data type, so a
  package that takes declarations refuses one by type: a state's place types
  ask `required?: never`, a form's fields `default?: false` on a boolean. A
  non-literal value (`required: flag`) carries no mark, and the package's
  run-time check refuses it by name. The marks are spelled inline (`Omit`,
  object literals) rather than through an unexported alias, so a consumer's
  `.d.ts` never names a type this package does not export.
- **One reader for every place.** `read(field, input)` takes what a place
  holds — a string, the strings of a repeated param, or the value itself
  (JSON, a history entry, a `File`) — and returns the value with every
  refused part replaced by its fallback (a list keeps the items it
  accepted) and the issues. A place that salvages (state) takes the value;
  one that refuses (a form, a route's params, the environment) reads the
  issues. An object is read by property access on its declared keys only,
  so a `Proxy` that hides undeclared names (the framework's environment)
  is read without being listed.
- **A refusal is named as the browser names it.** `Flag` is the
  `ValidityState` flag HTML sets for the same mistake — `valueMissing`,
  `typeMismatch`, `badInput`, `tooShort`, `tooLong`, `patternMismatch`,
  `rangeUnderflow`, `rangeOverflow`, `stepMismatch` — plus `tooFew` and
  `tooMany` for a list's count, so a form shows one message on both sides.
  The checks follow the input types: a number is read only in HTML's valid
  floating-point spelling (`0x10`, `' 2'`, `Infinity` are `badInput`), an
  email address by HTML's own pattern, a URL by `URL.canParse`, a pattern
  against the whole value with the `v` flag, a length in UTF-16 code units,
  and an empty text value is never `tooShort`.
- **Absence is the fallback.** `undefined`, `null`, `''` (for every kind but
  text) and an empty `File` are absent, and read as the `default`, else the
  kind's empty value — `''` for text, `false` for a boolean, `[]` for a
  list — or `undefined` for a kind that has none. Only `required` refuses
  absence (and a `false` boolean, as a required checkbox does).
- **A date is its string.** `date` is `YYYY-MM-DD`, `time` `HH:MM` with
  optional seconds, `datetime` the local `YYYY-MM-DDTHH:MM` — what the input
  types submit, and what JSON keeps. `Temporal.PlainDate` replaces them once
  Temporal is Baseline. A range is compared on the string with seconds and
  fraction filled in.
- **`write` spells a value as a URL holds it.** Nothing at the fallback, one
  string per item of a list, `true`/`false` for a boolean, and `null` for a
  value of another kind or a kind no string holds (a file, an object). The
  caller throws, under its own API name.
- **`explain` never repeats the value.** It words an issue in English for a
  log — an environment variable may be a secret.

## Layout

```
src/
  kinds.ts    the declaration data, Flag, FieldMessages, Field / ValueOf / ValuesOf
  field.ts    the builders, their types and marks (Builders), define's refusals
  read.ts     read and write (exported); fallbackOf, equal, patternOf (internal)
  explain.ts  an issue in English, without its value
  index.ts    the one entry: field, read, write, explain, and the types
```

## Conventions

- `type`, not `interface`; comments explain why the straightforward version
  was not used.
- Tests state a guarantee in their name, English; comments and commits are
  Japanese except docs/ and this file.
