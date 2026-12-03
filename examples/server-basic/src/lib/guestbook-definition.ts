import { defineForm, field } from '@k8ordo/form';

export const guestbookForm = defineForm({
  fields: {
    name: field.string({ required: true, maxLength: 40 }),
  },
});
