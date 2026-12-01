import type { ReactNode } from 'react';

import { greeting } from '../greeting';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <p id="greeting">{String(greeting)}</p>
        {children}
      </body>
    </html>
  );
}
