import { field } from '@k8ordo/field';
import type { ReactNode } from 'react';

export const paramsSchema = field.object({ year: field.integer() });

export default function YearLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  return children;
}
