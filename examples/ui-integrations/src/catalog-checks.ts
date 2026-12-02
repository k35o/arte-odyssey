import { catalogValueIssues } from '@k8ordo/ui/catalog';
import type { CatalogName } from '@k8ordo/ui/catalog';

/**
 * Drops every `null` key, nested ones included, and keeps list items as they
 * are. A format writes `null` for a prop it leaves out (OpenUI Lang for an
 * omitted positional argument, json-render for a state path that holds
 * nothing), and a schema's optional prop takes no `null`, so a glue drops
 * them before it checks or draws.
 */
export const withoutNulls = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(withoutNulls);
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).flatMap(([key, entry]) =>
        entry === null ? [] : [[key, withoutNulls(entry)]],
      ),
    );
  }
  return value;
};

/**
 * What is wrong with the value a format's state holds for the field `name`,
 * checked with the entry's `value.schema`, each issue ending with `from`,
 * which says where the value is held (`the state holds at "/form/name"`).
 * Nothing is wrong with a state that holds nothing there yet: the field then
 * starts from `value.initial(props)`.
 *
 * The model writes what the state starts from, so a glue calls this when it
 * validates what the model wrote, and again before it draws a field: several
 * renderers throw on a value of the wrong type.
 */
export const heldValueIssues = (
  name: CatalogName,
  held: unknown,
  from: string,
): string[] =>
  held === undefined || held === null
    ? []
    : catalogValueIssues(name, held).map(
        (issue) => `${issue} (the value ${from})`,
      );
