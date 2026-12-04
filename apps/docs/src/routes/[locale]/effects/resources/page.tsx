import { Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.effectsResources;

const DEFINE = `import { defineResource } from '@k8ordo/effects';

export type Source = { code: string; lang: string };

export const highlighted = defineResource({
  load: async ({ code, lang }: Source) => {
    const query = new URLSearchParams({ code, lang });
    const response = await fetch(\`/api/highlight?\${query}\`);
    return (await response.json()) as HighlightedCode;
  },
});`;

const READ = `'use client';

import { useResource } from '@k8ordo/effects';
import { Suspense, useDeferredValue } from 'react';

import { highlighted } from '../lib/highlighted';
import type { Source } from '../lib/highlighted';

function Highlighted({ code, lang }: Source) {
  const tokens = useResource(highlighted, { code, lang });
  return <Tokens tokens={tokens} />;
}

export function Code({ code, lang }: Source) {
  const deferredCode = useDeferredValue(code);
  return (
    <Suspense fallback={<Plain code={code} />}>
      <Highlighted code={deferredCode} lang={lang} />
    </Suspense>
  );
}`;

const LOAD = `const subscription = defineResource({
  load: async (scope: string) => {
    const { serviceWorker } = navigator;
    const registration = await serviceWorker.getRegistration(scope);
    return (await registration?.pushManager.getSubscription()) ?? null;
  },
});`;

const REFRESH = `const [isPending, startTransition] = useTransition();

<button
  disabled={isPending}
  onClick={() => {
    startTransition(async () => {
      await unsubscribe();
      startTransition(() => {
        subscription.refresh(registrationScope);
      });
    });
  }}
  type="button"
>
  Turn off notifications
</button>;`;

export default function EffectsResourcesPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/effects/resources">
      <DocSection id="define" title={t.defineTitle}>
        <CodeBlock
          code={DEFINE}
          lang="ts"
          marks={{ 5: 'highlight' }}
          title="src/lib/highlighted.ts"
        />
        <p>
          <Rich>{t.defineWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.defineModule()}</Rich>
        </p>
      </DocSection>

      <DocSection id="read" title={t.readTitle}>
        <CodeBlock
          callouts={{
            10: t.defineReadCallout(),
            15: t.defineDeferredCallout(),
            17: t.defineFallbackCallout(),
          }}
          code={READ}
          lang="tsx"
          marks={{
            10: 'highlight',
            15: 'highlight',
            17: 'highlight',
          }}
          title="src/components/code.tsx"
        />
        <p>
          <Rich>{t.readWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.defineSuspend()}</Rich>
        </p>
      </DocSection>

      <DocSection id="once" title={t.onceTitle}>
        <p>
          <Rich>{t.onceSame()}</Rich>
        </p>
        <p>
          <Rich>{t.onceUse()}</Rich>
        </p>
        <p>
          <Rich>{t.onceKey()}</Rich>
        </p>
      </DocSection>

      <DocSection id="server" title={t.serverTitle}>
        <p>
          <Rich>{t.serverFallback()}</Rich>
        </p>
        <p>
          <Rich>{t.serverModule()}</Rich>
        </p>
      </DocSection>

      <DocSection id="load" title={t.loadTitle}>
        <CodeBlock code={LOAD} lang="ts" title="src/lib/subscription.ts" />
        <p>
          <Rich>{t.loadRead()}</Rich>
        </p>
        <p>
          <Rich>{t.loadServerFunction()}</Rich>
        </p>
        <p>
          <Rich>{t.loadServerData()}</Rich>
        </p>
      </DocSection>

      <DocSection id="new-key" title={t.newKeyTitle}>
        <p>
          <Rich>{t.newKeyKeep()}</Rich>
        </p>
        <p>
          <Rich>{t.newKeyFallback()}</Rich>
        </p>
      </DocSection>

      <DocSection id="refresh" title={t.refreshTitle}>
        <CodeBlock
          callouts={{ 8: t.refreshAwaitCallout() }}
          code={REFRESH}
          lang="tsx"
          marks={{ 8: 'highlight', 9: 'highlight' }}
          title="notification-toggle.tsx"
        />
        <p>
          <Rich>{t.refreshWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.refreshTransition()}</Rich>
        </p>
        <p>
          <Rich>{t.refreshAwait()}</Rich>
        </p>
        <p>
          <Rich>{t.refreshAhead()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.refreshRejected()}</Rich>
          </p>
        </Pitfall>
      </DocSection>
    </DocPage>
  );
}
