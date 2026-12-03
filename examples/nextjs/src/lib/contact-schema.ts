import * as z from 'zod/mini';

import {
  bodyRequired,
  emailInvalid,
  nameRequired,
  nameTooLong,
} from '../messages/contact';

export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.minLength(1, { error: nameRequired }),
      z.maxLength(40, { error: nameTooLong }),
    ),
  email: z.email({ error: emailInvalid }),
  body: z.string().check(z.minLength(1, { error: bodyRequired })),
});
