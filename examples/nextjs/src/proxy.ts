import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { locales } from './i18n';

export function proxy(request: NextRequest): NextResponse {
  return NextResponse.redirect(
    new URL(`/${locales.negotiateRequest(request)}`, request.nextUrl),
  );
}

export const config = { matcher: '/' };
