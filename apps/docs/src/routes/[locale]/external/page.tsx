import { CodeBlock } from '../../../components/code-block';
import { LandingClaim, LandingHero } from '../../../components/landing';
import * as m from '../../../messages';

import styles from '../../../styles/pages/external.module.css';

const HERO_HEADER = `'use client';

import { useOnline, useScrollDirection } from '@k8ordo/external';

export function Header() {
  const online = useOnline();
  const hidden = useScrollDirection({ threshold: 64 }) === 'down';

  return (
    <header data-hidden={hidden}>
      {online ? null : <p>You are offline.</p>}
    </header>
  );
}`;

const CLAIM_EVENTS = `useWindowEvent('keydown', (event) => {
  if (event.key === 'Escape') setPresenting(false);
});

useDocumentEvent('visibilitychange', () => {
  if (document.visibilityState === 'hidden') save(draft);
});`;

const CLAIM_ONLINE = `'use client';

import { useOnline } from '@k8ordo/external';

export function OfflineNotice() {
  const online = useOnline();
  return online ? null : <p role="status">You are offline.</p>;
}`;

const CLAIM_POLLING = `usePolling(threadId, async (id, signal) => {
  const response = await fetch(\`/api/threads/\${id}\`, { signal });
  const thread = await parseThread(response);
  if (thread.status === 'running') return 2000;
  onSettled(thread);
  return null;
});`;

export default function ExternalPage() {
  return (
    <div className={styles.root}>
      <LandingHero
        code={
          <CodeBlock
            code={HERO_HEADER}
            lang="tsx"
            title="src/components/header.tsx"
          />
        }
        directory="external"
        install="@k8ordo/external"
        name="@k8ordo/external"
        tagline={m.external.tagline}
      />
      <LandingClaim
        body={m.external.claimNamedBody}
        title={m.external.claimNamedTitle}
      >
        <CodeBlock code={CLAIM_EVENTS} lang="tsx" title="presenter.tsx" />
      </LandingClaim>
      <LandingClaim
        body={m.external.claimHydrationBody}
        title={m.external.claimHydrationTitle}
      >
        <CodeBlock
          code={CLAIM_ONLINE}
          lang="tsx"
          marks={{ 6: 'highlight' }}
          title="src/components/offline-notice.tsx"
        />
      </LandingClaim>
      <LandingClaim
        body={m.external.claimStopsBody}
        title={m.external.claimStopsTitle}
      >
        <CodeBlock code={CLAIM_POLLING} lang="tsx" title="thread-status.tsx" />
      </LandingClaim>
    </div>
  );
}
