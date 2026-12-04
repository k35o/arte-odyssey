# Reading

`@k8ordo/state`, `@k8ordo/form` and `@k8ordo/framework` read declarations for
you. These are the functions they read with, for a boundary none of them owns.

## `read(declaration, input)`

```ts
import { field, read } from '@k8ordo/field';

const { value, issues } = read(
  field.object({ page: field.integer({ min: 1, default: 1 }) }),
  { page: '0' },
);
// value: { page: 1 }
// issues: [{ path: ['page'], flag: 'rangeUnderflow', field: … }]
```

Takes what a place holds — a string, the strings of a repeated URL param, or
the value itself (JSON, a history entry, a `File`) — and returns `{ value,
issues }`. A scalar handed several strings reads the first. It never throws.

- `value` is what the declaration read, with every refused part replaced by
  its fallback (the default, else the kind's empty value). A list keeps the
  items it accepted. Its type is `unknown`: with an issue, a `required` value
  with no default is `undefined`.
- `issues` is every refusal, each `{ path, flag, field }`: the keys and list
  indexes down to the value refused, its flag, and the declaration that
  refused it.

An object is read by property access on its declared keys only, so a `Proxy`
that hides undeclared names is read without being listed.

## `write(declaration, value)`

```ts
import { field, write } from '@k8ordo/field';

write(field.integer({ default: 1 }), 2); // ['2']
write(field.integer({ default: 1 }), 1); // [] — the default is no string at all
write(field.list(field.string()), ['a', 'b']); // ['a', 'b']
write(field.integer(), '2'); // null
```

The strings a value is written as where a place holds strings, as a URL does:
none at the fallback, one per item of a list, `true` or `false` for a boolean.
`null` when the value is not one the declaration can spell — a value of
another kind, or a kind no string holds (a file, an object). `read` of what
`write` returned gives the value back.

## `explain(issue)`

```ts
import { explain } from '@k8ordo/field';

explain(issues[0]); // 'is below 1'
```

Words an issue in English for a developer reading a log, without the value
that was refused, since that value may be a secret. A visitor is shown a
form's words instead.

## Flags

A refusal is named after the `ValidityState` flag HTML sets for the same
mistake, plus two for a list's count:

| Flag              | When                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| `valueMissing`    | `required`, and the value is absent (or a `false` boolean)                                                        |
| `typeMismatch`    | not the kind: not an email address, a URL, one of an enum's values, `true`/`false`, a `File`, an array, an object |
| `badInput`        | a number, date or time that is not spelled as one                                                                 |
| `tooShort`        | text shorter than `minLength`                                                                                     |
| `tooLong`         | text longer than `maxLength`                                                                                      |
| `patternMismatch` | text `pattern` does not match                                                                                     |
| `rangeUnderflow`  | below `min`                                                                                                       |
| `rangeOverflow`   | above `max`                                                                                                       |
| `stepMismatch`    | not on `step`, or a fraction for an `integer`                                                                     |
| `tooFew`          | a list with fewer items than its `min`                                                                            |
| `tooMany`         | a list with more items than its `max`                                                                             |
