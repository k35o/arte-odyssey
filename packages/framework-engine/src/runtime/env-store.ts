import { ENV_MODULE, readEnv } from './env-schema';
import type { EnvRead, EnvSource } from './env-schema';

export type EnvSettings = {
  /** `src/env.ts`'s `server` export; absent when it exports none. */
  readonly server?: unknown;
  readonly source: EnvSource;
  readonly envPrefix: readonly string[];
  /** What the client declaration refused as the config loaded, if it did. */
  readonly clientProblem: string | null;
  /** Under `vite dev`: a problem is answered per request instead of thrown. */
  readonly lenient: boolean;
};

const NO_SERVER_DECLARATION: EnvRead = {
  problem: `env: it holds nothing, since ${ENV_MODULE} exports no server declaration — declare there the variables the server reads`,
};

let read: EnvRead | undefined;

/**
 * Reads the server's environment against `src/env.ts`, once, as the request
 * handler loads, and hands back what the handler answers every request
 * with while it stands: `null` when nothing was refused.
 */
export const settleEnv = (settings: EnvSettings): string | null => {
  const declared = Object.hasOwn(settings, 'server');
  read = declared
    ? readEnv('server', settings.server, settings.source, settings.envPrefix)
    : NO_SERVER_DECLARATION;
  const problem =
    settings.clientProblem ??
    (declared && 'problem' in read ? read.problem : null);
  if (problem !== null && !settings.lenient) throw new Error(problem);
  return problem;
};

/** What the server declaration read; throws what stands in its way. */
export const envValues = (): Readonly<Record<string, unknown>> => {
  if (read === undefined) {
    throw new Error(
      `env: read where the request handler has not loaded ${ENV_MODULE} — read it from code the handler runs, as a page, a layout, a route.ts or a Server Action is`,
    );
  }
  if ('problem' in read) throw new Error(read.problem);
  return read.values;
};
