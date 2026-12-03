import { defineLocalState, field } from '@k8ordo/state';

export const densityState = defineLocalState('density', {
  fields: {
    density: field.enum(['comfortable', 'compact'], {
      default: 'comfortable',
    }),
  },
});
