'use client';

import { densityScript } from '../lib/density-script';

// state も effect も持たないが client の部品にする。Server Component が描いた
// <script> の本文は、全ページのペイロードに載る
export function DensityScript() {
  return <script>{densityScript}</script>;
}
