import {
  catalog,
  catalogPropIssues,
  catalogValueIssues,
} from '@k8ordo/ui/catalog';
import type { AnyCatalogEntry, CatalogName } from '@k8ordo/ui/catalog';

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
 * What is wrong with the value a format's state holds for `prop` of the
 * component `name`, each issue ending with `from`, which says where the value
 * is held (`the state holds at "/form/name"`). A field's value is checked with
 * the entry's `value.schema`, any other prop as that prop alone. Nothing is
 * wrong with a state that holds nothing there yet: a field then starts from
 * `value.initial(props)`.
 *
 * The model writes what the state starts from, so a glue calls this when it
 * validates what the model wrote, and again before it draws a field: several
 * renderers throw on a value of the wrong type.
 */
export const heldValueIssues = (
  name: CatalogName,
  prop: string,
  held: unknown,
  from: string,
): string[] => {
  const { props, value }: AnyCatalogEntry = catalog[name];
  if (
    held === undefined ||
    held === null ||
    !Object.hasOwn(props.shape, prop)
  ) {
    return [];
  }
  const issues =
    prop === value?.prop
      ? catalogValueIssues(name, held)
      : catalogPropIssues(
          name,
          { [prop]: withoutNulls(held) },
          {
            unresolved: Object.keys(props.shape).filter((key) => key !== prop),
          },
        );
  return issues.map((issue) => `${issue} (the value ${from})`);
};
