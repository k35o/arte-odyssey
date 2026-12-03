'use server';

import type { FormState } from '@k8ordo/form';
import { parseForm } from '@k8ordo/form/server';

import { contactForm } from './contact-definition';

export type ContactState = FormState & { accepted?: true };

// oxlint-disable-next-line eslint/require-await, typescript/require-await -- Server Action は中身が同期でも async でなければならない
export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = parseForm(contactForm, formData);
  if (!parsed.success) return parsed.state;
  return { accepted: true };
}
