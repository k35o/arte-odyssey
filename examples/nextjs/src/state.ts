import {
  defineCookieState,
  defineLocalState,
  definePageState,
} from '@k8ordo/state';
import * as z from 'zod/mini';

export const visitsState = defineLocalState(
  'visits',
  z.object({ count: z._default(z.number(), 0) }),
);

export const densityState = defineCookieState(
  'density',
  z.object({
    density: z._default(z.enum(['comfortable', 'compact']), 'comfortable'),
  }),
);

export const productsState = definePageState('products', {
  url: z.object({
    q: z._default(z.string(), ''),
    inStock: z._default(z.stringbool(), false),
  }),
});
