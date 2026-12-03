import { formFields } from '@k8ordo/form/server';
import { Heading, Stack } from '@k8ordo/ui';
import Link from 'next/link';

import { ProductFilter } from '../../components/product-filter';
import { PRODUCTS } from '../../lib/products';
import { showAll, showInStock, title } from '../../messages/products';
import { productsSchema, productsState } from '../../state';

export default async function ProductsPage({
  searchParams,
}: PageProps<'/products'>) {
  const url = productsState.parseUrl(await searchParams);
  const products = PRODUCTS.filter(
    (product) =>
      product.name.includes(url.q) && (!url.inStock || product.inStock),
  );
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <ProductFilter fields={formFields(productsSchema)} initialUrl={url} />
      <ul data-testid="products">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
      <nav className="flex gap-4">
        <Link href={productsState.href('/products', { inStock: true })}>
          {showInStock()}
        </Link>
        <Link href={productsState.href('/products', {})}>{showAll()}</Link>
      </nav>
    </Stack>
  );
}
