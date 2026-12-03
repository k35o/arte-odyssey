import { field } from '@k8ordo/field';

export const server = field.object({
  GREETING: field.string({ required: true }),
});

export const client = field.object({
  VITE_PAGE_SIZE: field.integer({ required: true }),
});
