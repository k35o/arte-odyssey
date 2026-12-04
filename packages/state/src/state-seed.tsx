import { stateCookies } from '@k8ordo/contracts';
import type { ReactNode } from 'react';

import { SeedProvider } from './seed-provider';
import type { UrlInput } from './url/codec';

/**
 * A request's cookies as a server lists them: Next.js's `await cookies()`
 * fits as it is.
 */
export type CookieList = {
  readonly getAll: () => ReadonlyArray<{
    readonly name: string;
    readonly value: string;
  }>;
};

export type StateSeedProps = {
  /**
   * The page's search: Next.js's `await searchParams`, or a
   * `URLSearchParams`. Seeds the page states below.
   */
  readonly search?: UrlInput | undefined;
  /** The request's cookies. Seeds the cookie states below. */
  readonly cookies?: CookieList | undefined;
  readonly children?: ReactNode;
};

const searchText = (input: UrlInput): string => {
  if (input instanceof URLSearchParams) return input.toString();
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue;
    for (const each of typeof value === 'string' ? [value] : value) {
      params.append(key, each);
    }
  }
  return params.toString();
};

/**
 * Hands the states below the request a page is rendered for, so their first
 * render — the server's, and the browser's hydration of the HTML it wrote —
 * shows the request's values rather than the defaults. For a server outside
 * `@k8ordo/framework`, which does it by itself: render it in a Server
 * Component, with the cookies in a layout and the search in a page, or both
 * in one. Only the cookies a cookie state writes go into the page; the rest
 * of the request stays on the server.
 */
export const StateSeed = ({
  search,
  cookies,
  children,
}: StateSeedProps): ReactNode => (
  <SeedProvider
    cookies={
      cookies === undefined
        ? undefined
        : stateCookies(
            cookies.getAll().map(({ name, value }) => [name, value] as const),
          )
    }
    search={search === undefined ? undefined : searchText(search)}
  >
    {children}
  </SeedProvider>
);
