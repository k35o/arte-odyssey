import { field } from '@k8ordo/field';
import type { ReactNode } from 'react';

export const params = field.object({ locale: field.string() });

export default function LocaleLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  return children;
}
