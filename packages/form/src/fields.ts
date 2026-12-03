import { field as builders } from '@k8ordo/field';
import type { FormBuilders } from '@k8ordo/field';

/**
 * The builders of a form's fields: every kind a state declares, and
 * `password` and `file`, with `required` and `messages` on each.
 */
export const field: FormBuilders = builders;
