import { field } from '@k8ordo/field';
import { definePageState, useAppState } from '@k8ordo/state';

const pageState = definePageState('page', {
  url: { q: field.string() },
});

export const usePage = (): unknown => useAppState(pageState);
