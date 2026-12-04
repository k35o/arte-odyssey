import { field } from '@k8ordo/field';
import { defineForm } from '@k8ordo/form';
import {
  defineCookieState,
  defineLocalState,
  definePageState,
} from '@k8ordo/state';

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

export const productsState = definePageState('products', {
  url: {
    q: field.string(),
    inStock: field.boolean(),
  },
});

export const productsForm = defineForm({ fields: productsState.url });
