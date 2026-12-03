import { setKind } from './store/kind';
import { memoryInitialSnapshot, memoryStoreOf } from './store/memory-store';
import type { StateValues } from './values';

/**
 * A typed shared box that lives for the JS runtime and resets on reload.
 * The one kind with no fields: its values never leave the runtime, so there
 * is no boundary to read them back from — a typed `update` is the only
 * writer, and it holds any value, a function or a `Map` included.
 */
export type MemoryState<Values extends StateValues = StateValues> = {
  kind: 'memory';
  /** Identity of this state: the store registry slot. */
  key: string;
  /** The initial values; also what SSR renders. */
  initial: Readonly<Values>;
};

export const defineMemoryState = <Values extends StateValues>(
  key: string,
  options: { readonly initial: Values },
): MemoryState<Values> => {
  const def: MemoryState<Values> = {
    kind: 'memory',
    key,
    initial: { ...options.initial },
  };
  setKind(def, {
    store: () => memoryStoreOf(def),
    initial: () => memoryInitialSnapshot(def),
  });
  return def;
};
