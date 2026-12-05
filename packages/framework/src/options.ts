import type { StaticOptions } from './static';
import type { ServerOptions } from './vite';

export const STATIC_ONLY = ['site'] as const;

export const TAKEN = {
  static: ['mode', 'reactCompiler', 'headers', 'csp', ...STATIC_ONLY],
  server: ['mode', 'reactCompiler', 'headers', 'csp'],
} as const satisfies {
  readonly static: ReadonlyArray<keyof StaticOptions>;
  readonly server: ReadonlyArray<keyof ServerOptions>;
};
