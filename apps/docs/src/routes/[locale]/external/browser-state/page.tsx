import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalBrowserState;

const BROWSER_ONLY = `'use client';

import { use } from 'react';
import { browser } from 'react-dom';

export function BaselineNotice() {
  use(browser('the notice depends on what this browser supports'));
  return supportsBaseline() ? null : (
    <p>Your browser is out of date.</p>
  );
}`;

const BROWSER_ONLY_USE = `<Suspense fallback={null}>
  <BaselineNotice />
</Suspense>`;

const ONLINE = `const online = useOnline();

return online ? null : <p>You are offline.</p>;`;

const FULLSCREEN = `const [fullscreen, setFullscreen] = useFullscreen();

<button
  onClick={() => {
    void setFullscreen(!fullscreen);
  }}
  type="button"
>
  {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
</button>;`;

const SCROLL = `import { useScrollDirection } from '@k8ordo/external';

export const useHidesOnScroll = () =>
  useScrollDirection({ threshold: 64 }) === 'down';`;

export default function ExternalBrowserStatePage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/external/browser-state"
    >
      <DocSection id="server" title={t.serverTitle}>
        <p>
          <Rich>{t.serverLead()}</Rich>
        </p>
        <ul>
          {[t.serverOnline, t.serverFullscreen, t.serverScroll].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <p>
          <Rich>{t.serverHydration()}</Rich>
        </p>
        <p>
          <Rich>{t.serverLater()}</Rich>
        </p>
      </DocSection>

      <DocSection id="browser-only" title={t.browserOnlyTitle}>
        <CodeBlock
          callouts={{ 7: t.browserOnlyCallout() }}
          code={BROWSER_ONLY}
          lang="tsx"
          marks={{ 7: 'highlight' }}
          title="src/components/baseline-notice.tsx"
        />
        <CodeBlock code={BROWSER_ONLY_USE} lang="tsx" />
        <p>
          <Rich>{t.browserOnlyWhen()}</Rich>
        </p>
        <p>
          <Rich>{t.browserOnlyHow()}</Rich>
        </p>
        <p>
          <Rich>{t.browserOnlyWhy()}</Rich>
        </p>
      </DocSection>

      <DocSection id="online" title={t.onlineTitle}>
        <CodeBlock code={ONLINE} lang="tsx" title="offline-notice.tsx" />
        <p>
          <Rich>{t.onlineRead()}</Rich>
        </p>
      </DocSection>

      <DocSection id="fullscreen" title={t.fullscreenTitle}>
        <CodeBlock
          code={FULLSCREEN}
          lang="tsx"
          marks={{ 5: 'highlight' }}
          title="fullscreen-button.tsx"
        />
        <p>
          <Rich>{t.fullscreenValue()}</Rich>
        </p>
        <p>
          <Rich>{t.fullscreenPromise()}</Rich>
        </p>
        <p>
          <Rich>{t.fullscreenElement()}</Rich>
        </p>
      </DocSection>

      <DocSection id="scroll" title={t.scrollTitle}>
        <CodeBlock
          code={SCROLL}
          lang="ts"
          marks={{ 4: 'highlight' }}
          title="src/lib/hides-on-scroll.ts"
        />
        <p>
          <Rich>{t.scrollValue()}</Rich>
        </p>
        <p>
          <Rich>{t.scrollThreshold()}</Rich>
        </p>
        <p>
          <Rich>{t.scrollShared()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
