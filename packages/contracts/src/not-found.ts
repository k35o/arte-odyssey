/**
 * The brand on what `@k8ordo/router`'s `notFound()` throws. The page that
 * throws it and the framework that catches it may hold two copies of the
 * router — the framework bundles what it runs — and two copies of a class
 * are two classes; a registry symbol is the one identity both share.
 */
export const NOT_FOUND_BRAND: unique symbol = Symbol.for(
  '@k8ordo/router/not-found',
);
