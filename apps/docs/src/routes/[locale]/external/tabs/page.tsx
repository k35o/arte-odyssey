import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalTabs;

const CHANNEL = `type Sync = { type: 'sync'; index: number };

const post = useBroadcastChannel(\`deck:\${slug}\`, {
  parse: parseSync,
  onMessage: ({ index }) => {
    goTo(index);
  },
});

post({ type: 'sync', index: next });`;

const PARSE = `const parseSync = (data: unknown): Sync | undefined =>
  typeof data === 'object' &&
  data !== null &&
  'type' in data &&
  data.type === 'sync' &&
  'index' in data &&
  Number.isInteger(data.index)
    ? { type: 'sync', index: data.index as number }
    : undefined;`;

const NULL_NAME = `const channel = sessionId === null ? null : \`session:\${sessionId}\`;
const post = useBroadcastChannel(channel, { parse: parseSync });`;

export default function ExternalTabsPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/external/tabs">
      <DocSection id="channel" title={t.channelTitle}>
        <CodeBlock
          callouts={{ 10: t.channelPostCallout() }}
          code={CHANNEL}
          lang="tsx"
          marks={{ 3: 'highlight', 10: 'highlight' }}
          title="deck-sync.tsx"
        />
        <p>
          <Rich>{t.channelJoin()}</Rich>
        </p>
        <p>
          <Rich>{t.channelPost()}</Rich>
        </p>
        <p>
          <Rich>{t.channelLatest()}</Rich>
        </p>
      </DocSection>

      <DocSection id="parse" title={t.parseTitle}>
        <CodeBlock code={PARSE} lang="ts" title="deck-sync.tsx" />
        <p>
          <Rich>{t.parseRequired()}</Rich>
        </p>
        <p>
          <Rich>{t.parseDrop()}</Rich>
        </p>
        <p>
          <Rich>{t.parseSender()}</Rich>
        </p>
      </DocSection>

      <DocSection id="null" title={t.nullTitle}>
        <CodeBlock code={NULL_NAME} lang="tsx" title="session-sync.tsx" />
        <p>
          <Rich>{t.nullJoin()}</Rich>
        </p>
        <p>
          <Rich>{t.nullPost()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
