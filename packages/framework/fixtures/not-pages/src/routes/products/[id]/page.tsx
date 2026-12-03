import { field } from '@k8ordo/field';
import { notFound } from '@k8ordo/router';

export const paramsSchema = field.object({ id: field.integer() });

const PRODUCTS = new Map([[1, 'first product']]);

export default function ProductPage({
  params,
}: {
  readonly params: { readonly id: number };
}) {
  const name = PRODUCTS.get(params.id);
  if (name === undefined) notFound();
  return <h1>{name}</h1>;
}
