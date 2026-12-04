import { field } from '@k8ordo/field';
import { defineForm } from '@k8ordo/form';

export const guestbookForm = defineForm({
  fields: {
    name: field.string({ required: true, maxLength: 40 }),
  },
});
