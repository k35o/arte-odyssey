// plugin-rsc は React の Flight を型なしで同梱している。テストが使う形だけを書く
declare module '@vitejs/plugin-rsc/vendor/react-server-dom/server.node' {
  import type { ReactNode } from 'react';

  export const renderToPipeableStream: (
    model: ReactNode,
    webpackMap: Readonly<Record<string, never>>,
    options?: { readonly onError?: (error: unknown) => void },
  ) => { pipe: (destination: NodeJS.WritableStream) => void };
}
