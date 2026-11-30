import { defineLocalState } from '@k8ordo/state';
import * as z from 'zod/mini';

export const densityState = defineLocalState(
  'density',
  z.object({
    density: z._default(z.enum(['comfortable', 'compact']), 'comfortable'),
  }),
);
