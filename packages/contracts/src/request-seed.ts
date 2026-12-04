/**
 * What a page's request hands `@k8ordo/state` for the first render of its
 * states: the server's render, and the browser's hydration of the HTML it
 * wrote. Without it both show the defaults, and the live values flash in a
 * render later. Plain data, so it crosses from a Server Component to the
 * browser as a prop. `@k8ordo/framework` hands it over by itself under
 * server mode; anywhere else `@k8ordo/state`'s `StateSeed` does.
 */
export type RequestSeed = {
  /** The request's search, as `URLSearchParams` spells it, `?` left out. */
  readonly search?: string | undefined;
  /** The request's cookies `@k8ordo/state` writes, by name, decoded. */
  readonly cookies?: Readonly<Record<string, string>> | undefined;
};

/** The start of every cookie name a `@k8ordo/state` cookie state writes. */
// localStorage の行と同じ名前空間だが、区切りは `.`。Cookie の名前は HTTP の
// token で、`:` は token に入らない
export const STATE_COOKIE_PREFIX = 'k8ordo-state.';

/**
 * The cookies of `entries` that a cookie state wrote. Only those cross into
 * the page: a seed is written into the HTML and the payload, and a cookie a
 * page's script must not read — a session's — would be there for every
 * script to read.
 */
export const stateCookies = (
  entries: Iterable<readonly [name: string, value: string]>,
): Record<string, string> => {
  const kept: Record<string, string> = {};
  for (const [name, value] of entries) {
    if (name.startsWith(STATE_COOKIE_PREFIX)) kept[name] = value;
  }
  return kept;
};
