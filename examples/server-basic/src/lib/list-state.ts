import { field } from '@k8ordo/field';
import { definePageState } from '@k8ordo/state';

// 商品一覧の絞り込み。URL の search に置き、ページ（サーバー）もこの
// 宣言で読む
export const listState = definePageState('products', {
  url: { q: field.string() },
});
