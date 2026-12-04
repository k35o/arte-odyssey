import { Note } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.stateBeforeHydration;

const THEME = `import { field } from '@k8ordo/field';
import { defineLocalState } from '@k8ordo/state';

export const themeState = defineLocalState('theme', {
  fields: { mode: field.enum(['light', 'dark']) },
});`;

const ACCESSORS = `themeState.storageKey;
// 'k8ordo-state:theme'

themeState.inlineRead();
// '(()=>{try{const v=JSON.parse(localStorage.getItem("k8ordo-state:theme"));…})()'`;

const LAYOUT = `import type { LayoutProps } from '@k8ordo/framework';

import { themeState } from '../state';

const applyTheme = \`(() => {
  const s = \${themeState.inlineRead()};
  if (s && s.mode === 'dark') {
    document.documentElement.classList.add('dark');
  }
})();\`;

export default function RootLayout({
  children,
}: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{applyTheme}</script>
      </head>
      <body>{children}</body>
    </html>
  );
}`;

export default function StateBeforeHydrationPage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/state/before-hydration"
    >
      <DocSection id="why" title={t.whyTitle}>
        <CodeBlock code={THEME} lang="ts" title="src/state.ts" />
        <CodeBlock
          code={ACCESSORS}
          lang="ts"
          marks={{ 1: 'highlight', 4: 'highlight' }}
        />
        <p>
          <Rich>{t.whyKey()}</Rich>
        </p>
        <p>
          <Rich>{t.whyDrift()}</Rich>
        </p>
        <p>
          <Rich>{t.whyCookie()}</Rich>
          <Rich>{t.whyCookieSee()}</Rich>
          <LocaleAnchor path="/:locale/framework/request">
            {m.framework.navRequest()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="embed" title={t.embedTitle}>
        <CodeBlock
          code={LAYOUT}
          lang="tsx"
          marks={{ 6: 'highlight', 16: 'highlight', 18: 'highlight' }}
          title="src/routes/layout.tsx"
        />
        <p>
          <Rich>{t.embedValue()}</Rich>
        </p>
        <p>
          <Rich>{t.embedSuppress()}</Rich>
        </p>
        <p>
          <Rich>{t.embedFramework()}</Rich>
          <LocaleAnchor path="/:locale/framework/csp">
            {m.framework.navCsp()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="null" title={t.nullTitle}>
        <p>
          <Rich>{t.nullLead()}</Rich>
        </p>
        <ul>
          {[
            t.nullNothing,
            t.nullCorrupt,
            t.nullNotObject,
            t.nullUnreadable,
            t.nullVersion,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="raw" title={t.rawTitle}>
        <p>
          <Rich>{t.rawModule()}</Rich>
        </p>
        <p>
          <Rich>{t.rawFields()}</Rich>
        </p>
        <Note>
          <p>
            <LocaleAnchor path="/:locale/color-scheme">
              @k8ordo/color-scheme
            </LocaleAnchor>
            <Rich>{t.rawColorScheme()}</Rich>
          </p>
        </Note>
      </DocSection>
    </DocPage>
  );
}
