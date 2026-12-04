import { field } from '@k8ordo/field';
import { notFound } from '@k8ordo/router';

export const params = field.object({ id: field.integer() });

const PRODUCTS = new Map([[1, 'first product']]);

export default function ProductPage({
  params: { id },
}: {
  readonly params: { readonly id: number };
}) {
  const name = PRODUCTS.get(id);
  if (name === undefined) notFound();
  return <h1>{name}</h1>;
}
