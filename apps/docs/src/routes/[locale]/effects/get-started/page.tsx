import { Note } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { PackageInstall } from '../../../../components/install';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.effectsGetStarted;

const HEADER = `'use client';

import { useOnline, useScrollDirection } from '@k8ordo/effects';

export function Header() {
  const online = useOnline();
  const hidden = useScrollDirection({ threshold: 64 }) === 'down';

  return (
    <header data-hidden={hidden}>
      {online ? null : <p>You are offline.</p>}
    </header>
  );
}`;

const SHORTCUT = `'use client';

import { useWindowEvent } from '@k8ordo/effects';

export function SearchShortcut({ onOpen }: { onOpen: () => void }) {
  useWindowEvent('keydown', (event) => {
    if (event.key === '/') onOpen();
  });

  return null;
}`;

export default function EffectsGetStartedPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/effects/get-started">
      <DocSection id="install" title={t.installTitle}>
        <PackageInstall name="@k8ordo/effects" />
        <p>
          <Rich>{t.installClient()}</Rich>
        </p>
      </DocSection>

      <DocSection id="header" title={t.headerTitle}>
        <CodeBlock
          callouts={{
            6: t.headerOnlineCallout(),
            7: t.headerScrollCallout(),
          }}
          code={HEADER}
          lang="tsx"
          marks={{ 6: 'highlight', 7: 'highlight' }}
          title="src/components/header.tsx"
        />
        <p>
          <Rich>{t.headerHooks()}</Rich>
        </p>
        <p>
          <Rich>{t.headerHydration()}</Rich>
        </p>
        <p>
          <Rich>{t.headerMore()}</Rich>
          <LocaleAnchor path="/:locale/effects/browser-state">
            {m.effects.navBrowserState()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="events" title={t.eventsTitle}>
        <CodeBlock
          callouts={{ 7: t.eventsLatestCallout() }}
          code={SHORTCUT}
          lang="tsx"
          marks={{ 6: 'highlight', 7: 'highlight' }}
          title="src/components/search-shortcut.tsx"
        />
        <p>
          <Rich>{t.eventsListener()}</Rich>
        </p>
        <p>
          <Rich>{t.eventsLatest()}</Rich>
        </p>
        <Note>
          <p>
            <Rich>{t.insteadBefore()}</Rich>
            <LocaleAnchor path="/:locale/effects/instead">
              {m.effects.navInstead()}
            </LocaleAnchor>
            <Rich>{t.insteadAfter()}</Rich>
          </p>
        </Note>
      </DocSection>
    </DocPage>
  );
}
