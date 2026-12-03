import { field } from '@k8ordo/field';
import type { ReactNode } from 'react';

// closed という区分だけを拒む
export const paramsSchema = field.object({
  section: field.string({ pattern: '(?!closed$).*' }),
});

export default function SectionLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Readonly<Record<string, string>>;
}) {
  return (
    <section
      data-keys={Object.keys(params).join(',')}
      data-section={params.section}
    >
      {children}
    </section>
  );
}
