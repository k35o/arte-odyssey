# Agent guide — packages/field

`@k8ordo/field` — the kinds of value the `@k8ordo/*` packages declare, read
and spell, written once. **Private**: it is never published. Each member that
declares values bundles it at pack time (`deps.alwaysBundle` in its
`vite.config.ts`) and hands its users the builders as `field`: `@k8ordo/state`
for its places, `@k8ordo/form` for a form's fields, `@k8ordo/framework` for a
route's params and the environment. `@k8ordo/i18n` builds its `[locale]`
params declaration with it, the framework's engine reads declarations with
it, and `@k8ordo/router` names its types for `ParsedParams`. Nothing outside
this repository can resolve the name. The shared discipline (React 19 / RSC assumed, Baseline
newly available only) is in the repository root's [`CLAUDE.md`](../../CLAUDE.md).

It is not `@k8ordo/contracts`: that package holds what two members agree on
only when they are combined. A member declares values on its own, with no
other member present, so the vocabulary is shared implementation, not a
promise between packages.

## Commands

```bash
pnpm test          # unit (node)
pnpm build         # vp pack (each member bundles the result)
pnpm typecheck
pnpm check         # check:write to auto-fix
```

## The invariants

- **A declaration is plain, frozen data, and only a builder makes one.**
  `field.integer({ min: 1, default: 1 })` returns
  `{ '~kind': 'integer', min: 1, default: 1 }`. The `~kind` key keeps a
  hand-written object out: nobody types it, and the builders' types are the
  only ones that carry the value type (`~types`, never set, as Standard
  Schema's `types`). Being data, a declaration one member built is read by
  another member's copy of this package — a form reads a state's url
  declaration — and nothing compares identities across copies.
- **The types refuse what they can, and the builder refuses the rest by
  name.** Each builder's options are a closed object type, so an option the
  kind does not take is an excess-property error at that key; an enum's
  default is typed by its values; no `as const` is ever needed, because the
  builders take their arguments as `const` type parameters. At run time
  `define` refuses an unknown option, `min` above `max`, an enum with no
  values or a repeated one, a pattern the `v` flag rejects, and a default
  the declaration's own constraints refuse — each as `field.<kind>: …`.
- **A member narrows the builders by type, never by a second
  implementation.** `field` is typed `FormBuilders`; a member re-exports it
  as `StateBuilders` (no `required`, no `messages`, no `password` or
  `file`) or `TextBuilders` (`required`, no `messages`). The runtime object
  is the same.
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
  kinds.ts    the declaration data, Flag, Message(s), Field / ValueOf / ValuesOf
  field.ts    the builders, their types per place (Form/State/TextBuilders), define's refusals
  read.ts     read, write, fallbackOf, equal, patternOf
  explain.ts  an issue in English, without its value
```

## Conventions

- `type`, not `interface`; comments explain why the straightforward version
  was not used.
- Tests state a guarantee in their name, English; comments and commits are
  Japanese except this file.
