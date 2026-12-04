import { CodeBlock } from '../../../components/code-block';
import { LandingClaim, LandingHero } from '../../../components/landing';
import * as m from '../../../messages';

import styles from '../../../styles/pages/effects.module.css';

const HERO_HEADER = `'use client';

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

const CLAIM_EVENTS = `useWindowEvent('keydown', (event) => {
  if (event.key === 'Escape') setPresenting(false);
});

useDocumentEvent('visibilitychange', () => {
  if (document.visibilityState === 'hidden') save(draft);
});`;

const CLAIM_ONLINE = `'use client';

import { useOnline } from '@k8ordo/effects';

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

export default function EffectsPage() {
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
        directory="effects"
        install="@k8ordo/effects"
        name="@k8ordo/effects"
        tagline={m.effects.tagline}
      />
      <LandingClaim
        body={m.effects.claimNamedBody}
        title={m.effects.claimNamedTitle}
      >
        <CodeBlock code={CLAIM_EVENTS} lang="tsx" title="presenter.tsx" />
      </LandingClaim>
      <LandingClaim
        body={m.effects.claimHydrationBody}
        title={m.effects.claimHydrationTitle}
      >
        <CodeBlock
          code={CLAIM_ONLINE}
          lang="tsx"
          marks={{ 6: 'highlight' }}
          title="src/components/offline-notice.tsx"
        />
      </LandingClaim>
      <LandingClaim
        body={m.effects.claimStopsBody}
        title={m.effects.claimStopsTitle}
      >
        <CodeBlock code={CLAIM_POLLING} lang="tsx" title="thread-status.tsx" />
      </LandingClaim>
    </div>
  );
}
