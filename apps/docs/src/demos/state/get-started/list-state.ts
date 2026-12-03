import { definePageState, field } from '@k8ordo/state';

// ページに載せる定義と同じ形
export const listState = definePageState('state-get-started-demo', {
  url: {
    inStock: field.boolean(),
    page: field.integer({ min: 1, default: 1 }),
  },
});
