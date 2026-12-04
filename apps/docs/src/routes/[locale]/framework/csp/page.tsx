import { Note, Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import {
  DocPage,
  DocSection,
  DocSubsection,
} from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.frameworkCsp;

const SERVER_POLICY = `script-src 'nonce-…' 'strict-dynamic';
object-src 'none';
base-uri 'none'`;

const STATIC_POLICY = `script-src 'self' 'sha256-…';
object-src 'none';
base-uri 'none'`;

const ADD_CONFIG = `import { framework } from '@k8ordo/framework/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    framework({
      mode: 'server',
      csp: {
        'img-src': ["'self'", 'https://images.example.com'],
        'connect-src': ["'self'", 'https://api.example.com'],
      },
    }),
  ],
});`;

const PREPAINT_TEXT = `import { densityState } from '../state';

export const densityScript = \`(() => {
  const s = \${densityState.inlineRead()};
  if (s && s.density === 'compact') {
    document.documentElement.dataset.density = 'compact';
  }
})();\`;`;

const PREPAINT_COMPONENT = `'use client';

import { densityScript } from '../lib/density-script';

export function DensityScript({ nonce }: { nonce?: string }) {
  return <script nonce={nonce}>{densityScript}</script>;
}`;

const PREPAINT_HASH = `import { framework, scriptHash } from '@k8ordo/framework/vite';
import { defineConfig } from 'vite';

import { densityScript } from './src/lib/density-script';

export default defineConfig({
  plugins: [
    framework({
      mode: 'static',
      site: 'https://example.com',
      csp: {
        'script-src': [await scriptHash(densityScript)],
      },
    }),
  ],
});`;

export default function FrameworkCspPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/framework/csp">
      <DocSection id="signed" title={t.signedTitle}>
        <p>
          <Rich>{t.signedScripts()}</Rich>
        </p>
        <p>
          <Rich>{t.signedStyle()}</Rich>
        </p>
        <p>
          <Rich>{t.signedNothingElse()}</Rich>
        </p>
      </DocSection>

      <DocSection id="add" title={t.addTitle}>
        <CodeBlock
          code={ADD_CONFIG}
          lang="ts"
          marks={{ 8: 'highlight', 9: 'highlight', 10: 'highlight' }}
          title="vite.config.ts"
        />
        <p>
          <Rich>{t.addShape()}</Rich>
        </p>
        <p>
          <Rich>{t.addOnly()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.addRefused()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="static" title={t.staticTitle}>
        <p>
          <Rich>{t.staticLead()}</Rich>
        </p>
        <DocSubsection id="meta" title={t.metaTitle}>
          <CodeBlock code={STATIC_POLICY} lang="text" />
          <p>
            <Rich>{t.metaWhere()}</Rich>
          </p>
          <p>
            <Rich>{t.optionHash()}</Rich>
          </p>
          <p>
            <Rich>{t.optionStyle()}</Rich>
          </p>
          <p>
            <Rich>{t.ownRefused()}</Rich>
          </p>
          <Note>
            <p>
              <Rich>{t.staticDev()}</Rich>
            </p>
          </Note>
        </DocSubsection>
        <DocSubsection id="refused" title={t.refusedTitle}>
          <p>
            <Rich>{t.refusedDynamic()}</Rich>
          </p>
          <p>
            <Rich>{t.refusedMeta()}</Rich>
          </p>
          <p>
            <Rich>{t.refusedReportTo()}</Rich>
          </p>
          <p>
            <Rich>{t.refusedHeaderScripts()}</Rich>
          </p>
          <p>
            <Rich>{t.refusedHeaderStyle()}</Rich>
          </p>
        </DocSubsection>
      </DocSection>

      <DocSection id="server" title={t.serverTitle}>
        <p>
          <Rich>{t.serverLead()}</Rich>
        </p>
        <DocSubsection id="header" title={t.headerTitle}>
          <CodeBlock code={SERVER_POLICY} lang="text" />
          <p>
            <Rich>{t.headerNonce()}</Rich>
          </p>
          <Note>
            <p>
              <Rich>{t.headerDev()}</Rich>
            </p>
          </Note>
          <p>
            <Rich>{t.headerWhere()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="sign" title={t.signTitle}>
          <p>
            <Rich>{t.signOwn()}</Rich>
          </p>
          <p>
            <Rich>{t.signStylePrecedence()}</Rich>
          </p>
          <p>
            <Rich>{t.signRender()}</Rich>
          </p>
          <p>
            <Rich>{t.signOutside()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="cache" title={t.cacheTitle}>
          <p>
            <Rich>{t.cacheShared()}</Rich>
          </p>
        </DocSubsection>
      </DocSection>

      <DocSection id="prepaint" title={t.prepaintTitle}>
        <CodeBlock
          code={PREPAINT_TEXT}
          lang="ts"
          marks={{ 4: 'highlight' }}
          title="src/lib/density-script.ts"
        />
        <p>
          <Rich>{t.prepaintWhere()}</Rich>
        </p>
        <CodeBlock
          code={PREPAINT_COMPONENT}
          lang="tsx"
          marks={{ 1: 'highlight', 5: 'highlight', 6: 'highlight' }}
          title="src/components/density-script.tsx"
        />
        <p>
          <Rich>{t.prepaintClient()}</Rich>
        </p>
        <p>
          <Rich>{t.prepaintNonce()}</Rich>
        </p>
        <CodeBlock
          code={PREPAINT_HASH}
          lang="ts"
          marks={{ 1: 'highlight', 12: 'highlight' }}
          title="vite.config.ts"
        />
        <p>
          <Rich>{t.prepaintHash()}</Rich>
        </p>
        <p>
          <Rich>{t.prepaintExact()}</Rich>
        </p>
        <p>
          <Rich>{t.prepaintSuppress()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
