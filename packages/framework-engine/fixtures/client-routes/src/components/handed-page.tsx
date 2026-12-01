'use client';

import { Handed } from './handed';
import type { HandedProps } from './handed';

export default function HandedPage({ pathname, request }: HandedProps) {
  return <Handed pathname={pathname} request={request} />;
}
