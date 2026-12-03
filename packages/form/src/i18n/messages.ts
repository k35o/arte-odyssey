import type { FieldData, Flag } from '@k8ordo/field';

/**
 * The words a form shows a visitor for a refused value, one per flag. Each
 * takes the declaration that refused it, for the bound it names (`maxLength`,
 * `min`) and the kind it asks for (an email address, a date).
 */
export type Messages = Readonly<Record<Flag, (field: FieldData) => string>>;
