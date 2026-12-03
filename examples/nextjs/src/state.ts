import {
  defineCookieState,
  defineLocalState,
  definePageState,
  field,
} from '@k8ordo/state';
import * as z from 'zod/mini';

export const visitsState = defineLocalState('visits', {
  fields: { count: field.number({ default: 0 }) },
});

export const densityState = defineCookieState('density', {
  fields: {
    density: field.enum(['comfortable', 'compact'], {
      default: 'comfortable',
    }),
  },
});

// form が state の宣言を読むまでの間、GET フォームはこのスキーマで描いて読む
export const productsSchema = z.object({
  q: z._default(z.string(), ''),
  inStock: z._default(z.stringbool(), false),
});

export const productsState = definePageState('products', {
  url: {
    q: field.string(),
    inStock: field.boolean(),
  },
});
