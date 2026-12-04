import { field } from '@k8ordo/field';
import { definePageState } from '@k8ordo/state';

export const TABS = ['overview', 'details', 'reviews'] as const;

export const demoState = definePageState('state-demo', {
  url: {
    tab: field.enum(TABS, { default: 'overview' }),
    page: field.integer({ min: 1, default: 1 }),
  },
});
