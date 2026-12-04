import { field } from '@k8ordo/field';
import { defineForm } from '@k8ordo/form';

import {
  bodyRequired,
  emailInvalid,
  nameRequired,
  nameTooLong,
} from '../messages/contact';

export const contactForm = defineForm({
  fields: {
    name: field.string({
      required: true,
      maxLength: 40,
      messages: { valueMissing: nameRequired, tooLong: nameTooLong },
    }),
    email: field.email({
      required: true,
      messages: { valueMissing: emailInvalid, typeMismatch: emailInvalid },
    }),
    body: field.string({
      required: true,
      messages: { valueMissing: bodyRequired },
    }),
  },
});
