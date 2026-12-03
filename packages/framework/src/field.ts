import { field as builders } from '@k8ordo/field';
import type { TextBuilders } from '@k8ordo/field';

/**
 * The builders of what an application declares to the framework: a route
 * file's `paramsSchema` (`field.object({ id: field.integer({ min: 1 }) })`)
 * and the `server` and `client` that `src/env.ts` exports. Each reads a
 * string — a path segment, an environment variable — as its kind, and
 * `required` refuses a variable the environment does not hold.
 */
export const field: TextBuilders = builders;
