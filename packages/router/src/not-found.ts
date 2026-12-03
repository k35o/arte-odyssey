import { NOT_FOUND_BRAND } from '@k8ordo/contracts';

class NotFound extends Error {
  readonly [NOT_FOUND_BRAND] = true;

  constructor() {
    super('not found');
    this.name = 'NotFound';
  }
}

/**
 * Says, from a page, that its pathname is not a page after all — the
 * product the id names does not exist. Thrown, so the lines after it never
 * run. Under `@k8ordo/framework` the nearest
 * `not-found.tsx` answers instead, under a 404.
 */
// A declaration rather than an arrow: a call narrows what follows it
// (`if (!product) notFound();`) only when the callee's type is explicit.
export function notFound(): never {
  throw new NotFound();
}

/** Whether a thrown value is what `notFound()` throws. */
export const isNotFound = (value: unknown): boolean =>
  typeof value === 'object' &&
  value !== null &&
  (value as { [NOT_FOUND_BRAND]?: unknown })[NOT_FOUND_BRAND] === true;
