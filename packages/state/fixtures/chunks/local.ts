import { field } from '@k8ordo/field';
import { defineLocalState, useAppState } from '@k8ordo/state';

const localState = defineLocalState('local', {
  fields: { on: field.boolean() },
});

export const useLocal = (): unknown => useAppState(localState);
