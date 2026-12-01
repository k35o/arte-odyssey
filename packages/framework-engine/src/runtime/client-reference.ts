const CLIENT_REFERENCE = Symbol.for('react.client.reference');

/**
 * Whether a component is a client reference: what the export of a
 * `'use client'` module is in the RSC graph, whichever file hands it on. The
 * mark is React's own, the one its Flight server reads to send a reference
 * instead of rendering.
 */
export const isClientReference = (component: unknown): boolean =>
  (typeof component === 'function' ||
    (typeof component === 'object' && component !== null)) &&
  (component as { $$typeof?: unknown }).$$typeof === CLIENT_REFERENCE;
