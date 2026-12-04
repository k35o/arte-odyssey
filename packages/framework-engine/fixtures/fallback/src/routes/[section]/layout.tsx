import { field } from '@k8ordo/field';
import type { ReactNode } from 'react';

// closed という区分だけを拒む
export const params = field.object({
  section: field.string({ pattern: '(?!closed$).*' }),
});

export default function SectionLayout({
  children,
  params: received,
}: {
  children: ReactNode;
  params: Readonly<Record<string, string>>;
}) {
  return (
    <section
      data-keys={Object.keys(received).join(',')}
      data-section={received.section}
    >
      {children}
    </section>
  );
}
