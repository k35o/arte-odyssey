import { message } from '@k8ordo/i18n';

export const title = message({ ja: '商品', en: 'Products' });
export const keyword = message({ ja: 'キーワード', en: 'Keyword' });
export const inStockOnly = message({ ja: '在庫ありだけ', en: 'In stock only' });
export const search = message({ ja: '絞り込む', en: 'Filter' });
export const showInStock = message({
  ja: '在庫ありを見る',
  en: 'See what is in stock',
});
export const showAll = message({ ja: 'すべて見る', en: 'See everything' });
export const searching = message({
  ja: (q: string) => (q === '' ? 'すべての商品' : `「${q}」で絞り込み中`),
  en: (q) => (q === '' ? 'All products' : `Filtering by “${q}”`),
});
