import { defineLocalState, field, useAppState } from '@k8ordo/state';

const localState = defineLocalState('local', {
  fields: { on: field.boolean() },
});

export const useLocal = (): unknown => useAppState(localState);
