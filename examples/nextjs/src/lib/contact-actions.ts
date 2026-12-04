'use server';

import type { FormState } from '@k8ordo/form';
import { parseForm } from '@k8ordo/form/server';

import { locales } from '../i18n';
import { contactForm } from './contact-definition';

export type ContactState = FormState & { accepted?: true };

// Server Action には root params が届かない。locale はページが bind で渡し、
// 訪問者が書き換えられる値なので集合で読み直す
// oxlint-disable-next-line eslint/require-await, typescript/require-await -- Server Action は中身が同期でも async でなければならない
export async function sendContact(
  locale: string,
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  return locales.run(locales.is(locale) ? locale : locales.default, () => {
    const parsed = parseForm(contactForm, formData);
    if (!parsed.success) return parsed.state;
    return { accepted: true };
  });
}
