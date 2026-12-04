import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalPolling;

const POLL = `usePolling(threadId, async (id, signal) => {
  const response = await fetch(\`/api/threads/\${id}\`, { signal });
  const thread = await parseThread(response);
  if (thread.status === 'running') return 2000;
  onSettled(thread);
  return null;
});`;

const KEY = `const key = mode === null ? null : \`\${threadId}:\${mode}\`;

usePolling(key, poll);`;

const FAILURE = `usePolling(threadId, async (id, signal) => {
  try {
    const response = await fetch(\`/api/threads/\${id}\`, { signal });
    onUpdate(await parseThread(response));
    return 2000;
  } catch {
    return 10_000;
  }
});`;

export default function ExternalPollingPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/external/polling">
      <DocSection id="poll" title={t.pollTitle}>
        <CodeBlock
          callouts={{ 4: t.pollAgainCallout(), 6: t.pollStopCallout() }}
          code={POLL}
          lang="tsx"
          marks={{ 4: 'highlight', 6: 'highlight' }}
          title="thread-status.tsx"
        />
        <p>
          <Rich>{t.pollCall()}</Rich>
        </p>
        <p>
          <Rich>{t.pollInterval()}</Rich>
        </p>
        <p>
          <Rich>{t.pollLatest()}</Rich>
        </p>
      </DocSection>

      <DocSection id="key" title={t.keyTitle}>
        <CodeBlock code={KEY} lang="tsx" title="thread-status.tsx" />
        <p>
          <Rich>{t.keyRestart()}</Rich>
        </p>
        <p>
          <Rich>{t.keyPrimitive()}</Rich>
        </p>
      </DocSection>

      <DocSection id="failure" title={t.failureTitle}>
        <CodeBlock
          code={FAILURE}
          lang="tsx"
          marks={{ 6: 'highlight', 7: 'highlight' }}
          title="thread-status.tsx"
        />
        <p>
          <Rich>{t.failureThrow()}</Rich>
        </p>
        <p>
          <Rich>{t.failureInvalid()}</Rich>
        </p>
        <p>
          <Rich>{t.failureKeep()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
