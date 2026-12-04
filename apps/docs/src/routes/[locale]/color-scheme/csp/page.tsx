import { Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.colorSchemeCsp;

const LAYOUT = `import {
  ColorSchemeProvider,
  ColorSchemeScript,
} from '@k8ordo/color-scheme';
import type { LayoutProps } from '@k8ordo/framework';
import { nonce } from '@k8ordo/framework/server';

import { colorScheme } from '../color-scheme';

export default function RootLayout({
  children,
}: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript nonce={nonce()} scheme={colorScheme} />
      </head>
      <body>
        <ColorSchemeProvider scheme={colorScheme}>
          {children}
        </ColorSchemeProvider>
      </body>
    </html>
  );
}`;

const HASH = `import { colorSchemeScriptHash } from '@k8ordo/color-scheme';

import { colorScheme } from './src/color-scheme';

const hash = await colorSchemeScriptHash(colorScheme);
const policy = \`script-src 'self' \${hash}\`;`;

const DEFINITION = `export const colorScheme = defineColorScheme({
  defaultPreference: 'dark',
  themeColor: { light: '#ffffff', dark: '#18181b' },
});`;

export default function ColorSchemeCspPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/color-scheme/csp">
      <DocSection id="blocked" title={t.blockedTitle}>
        <p>
          <Rich>{t.blockedEffect()}</Rich>
        </p>
        <p>
          <Rich>{t.blockedFlash()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.blockedUnsafe()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="nonce" title={t.nonceTitle}>
        <CodeBlock
          callouts={{ 16: t.nonceCallout() }}
          code={LAYOUT}
          lang="tsx"
          marks={{ 16: 'highlight' }}
          title="src/routes/layout.tsx"
        />
        <p>
          <Rich>{t.nonceProp()}</Rich>
        </p>
        <p>
          <Rich>{t.nonceServerBefore()}</Rich>
          <LocaleAnchor path="/:locale/framework/csp">
            {t.frameworkLink()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="hash" title={t.hashTitle}>
        <CodeBlock
          code={HASH}
          lang="ts"
          marks={{ 5: 'highlight' }}
          title="vite.config.ts"
        />
        <p>
          <Rich>{t.hashFunction()}</Rich>
        </p>
        <p>
          <Rich>{t.hashComputed()}</Rich>
        </p>
        <p>
          <Rich>{t.hashStaticBefore()}</Rich>
          <LocaleAnchor path="/:locale/framework/csp">
            {t.frameworkLink()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="default" title={t.defaultTitle}>
        <CodeBlock
          code={DEFINITION}
          lang="ts"
          marks={{ 2: 'highlight', 3: 'highlight' }}
          title="src/color-scheme.ts"
        />
        <p>
          <Rich>{t.defaultSame()}</Rich>
        </p>
        <p>
          <Rich>{t.defaultModule()}</Rich>
        </p>
        <p>
          <Rich>{t.defaultNonce()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
