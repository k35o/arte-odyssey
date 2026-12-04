import { field } from '@k8ordo/field';
import { notFound } from '@k8ordo/framework';
import type { PageProps } from '@k8ordo/framework';

import { findProduct } from '../../../lib/catalog.server';

// [id] が受け取る値の形。合わないパスはこのルートが答えない（404）
export const params = field.object({ id: field.integer({ min: 1 }) });

// id は宣言が読む値の型: Register 経由で number になる。export した params と
// 名前が重ならないよう、props の params は 1 段深く分けて受け取る
export default async function ProductPage({
  params: { id },
}: PageProps<'/products/:id'>) {
  const product = await findProduct(id);
  // 宣言は形しか見られない。無い商品はページ自身が言い、いちばん近い
  // not-found.tsx が 404 で答える
  if (product === undefined) notFound();
  return (
    <>
      <title>{product.name}</title>
      <h1 data-testid="title">{product.name}</h1>
      <p data-testid="product-id">{`${typeof id}:${String(id)}`}</p>
    </>
  );
}
