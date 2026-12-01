'use client';

import type { ReactNode } from 'react';

import { Handed } from '../../components/handed';
import type { HandedProps } from '../../components/handed';

export default function FramedLayout({
  children,
  pathname,
  request,
}: HandedProps & { readonly children: ReactNode }) {
  return (
    <section>
      <Handed pathname={pathname} request={request} />
      {children}
    </section>
  );
}
