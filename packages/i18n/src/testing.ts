import { localeSetSlot, localeStorageSlot } from '@k8ordo/contracts';

/**
 * Forgets what `defineLocales` registered on `globalThis` — the locale set
 * and the server's storage of the current locale — so what runs next reads
 * as an application that defines no set: a message throws, `currentLocale()`
 * is `null`, and `@k8ordo/ui` speaks English. A test that needs a set again
 * defines it again; the locale a route's params entered is gone with the
 * storage.
 */
export const resetLocaleRegistry = (): void => {
  localeSetSlot.set(undefined);
  localeStorageSlot.set(undefined);
};
