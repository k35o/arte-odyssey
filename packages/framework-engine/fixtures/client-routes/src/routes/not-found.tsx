'use client';

import { Handed } from '../components/handed';
import type { HandedProps } from '../components/handed';

export default function NotFound({ pathname, request }: HandedProps) {
  return <Handed pathname={pathname} request={request} />;
}
