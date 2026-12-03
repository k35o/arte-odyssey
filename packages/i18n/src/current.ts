import { currentLocale as resolveCurrentLocale } from '@k8ordo/contracts';

import type { RegisteredLocale } from './register';

/**
 * The current locale as the application's set resolves it — the one named
 * (the request on a server, the URL's first segment in the browser), else
 * the set's default — or `null` when no set is defined in this environment.
 * A message refuses the `null`; a library rendering inside an application it
 * does not know (`@k8ordo/ui`'s built-in text) takes it as no locale: an
 * application that never defined a set has none, whatever its URL happens
 * to start with, so the server and the browser both answer `null` and agree.
 */
export const currentLocale = (): RegisteredLocale | null =>
  resolveCurrentLocale() as RegisteredLocale | null;
