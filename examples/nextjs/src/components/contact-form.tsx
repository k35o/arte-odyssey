'use client';

import { useForm } from '@k8ordo/form';
import type { FormFields } from '@k8ordo/form';
import { Alert, Button, FormControl, TextField, Textarea } from '@k8ordo/ui';
import { useActionState } from 'react';

import type { ContactState } from '../lib/contact-actions';
import type { contactForm } from '../lib/contact-definition';
import { body, email, name, send, sent } from '../messages/contact';

export function ContactForm({
  action,
  fields,
}: {
  action: (previous: ContactState, formData: FormData) => Promise<ContactState>;
  fields: FormFields<typeof contactForm>;
}) {
  const [state, formAction] = useActionState(action, {});
  const form = useForm(fields, state);
  const nameField = form.field('name');
  const emailField = form.field('email');
  const bodyField = form.field('body');
  return (
    <form className="flex flex-col gap-4" {...form.props} action={formAction}>
      {state.accepted === true && <Alert message={sent()} tone="success" />}
      <FormControl
        errorText={nameField.error}
        label={name()}
        renderInput={(props) => <TextField {...props} {...nameField.input} />}
        required={nameField.required}
      />
      <FormControl
        errorText={emailField.error}
        label={email()}
        renderInput={(props) => <TextField {...props} {...emailField.input} />}
        required={emailField.required}
      />
      <FormControl
        errorText={bodyField.error}
        label={body()}
        renderInput={(props) => <Textarea {...props} {...bodyField.input} />}
        required={bodyField.required}
      />
      <Button type="submit" variant="solid">
        {send()}
      </Button>
    </form>
  );
}
