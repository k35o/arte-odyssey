import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalTimers;

const INTERVAL = `useInterval(() => {
  post({ type: 'alive' });
}, 5000);`;

const TIMEOUT = `const [showHint, setShowHint] = useState(false);

useTimeout(() => {
  setShowHint(true);
}, 3000);`;

const WATCHDOG = `const restart = useTimeout(() => {
  window.close();
}, 15_000);

useBroadcastChannel(channelName, {
  parse: parseAlive,
  onMessage: restart,
});`;

const FRAMES = `const [count, setCount] = useState(20);

useAnimationFrame(() => {
  startTransition(() => {
    setCount(count + 50);
  });
}, count < items.length);

return items
  .slice(0, count)
  .map((item) => <Row item={item} key={item.id} />);`;

export default function ExternalTimersPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/external/timers">
      <DocSection id="interval" title={t.intervalTitle}>
        <CodeBlock code={INTERVAL} lang="tsx" title="viewer.tsx" />
        <p>
          <Rich>{t.intervalRun()}</Rich>
        </p>
        <p>
          <Rich>{t.intervalNull()}</Rich>
        </p>
      </DocSection>

      <DocSection id="timeout" title={t.timeoutTitle}>
        <CodeBlock code={TIMEOUT} lang="tsx" title="hint.tsx" />
        <p>
          <Rich>{t.timeoutRun()}</Rich>
        </p>
        <p>
          <Rich>{t.timeoutCancel()}</Rich>
        </p>
      </DocSection>

      <DocSection id="restart" title={t.restartTitle}>
        <CodeBlock
          callouts={{ 7: t.restartCallout() }}
          code={WATCHDOG}
          lang="tsx"
          marks={{ 1: 'highlight', 7: 'highlight' }}
          title="presenter.tsx"
        />
        <p>
          <Rich>{t.restartWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.restartWatchdog()}</Rich>
        </p>
      </DocSection>

      <DocSection id="frames" title={t.frameTitle}>
        <CodeBlock
          callouts={{ 7: t.frameRunningCallout() }}
          code={FRAMES}
          lang="tsx"
          marks={{ 3: 'highlight', 7: 'highlight' }}
          title="search-results.tsx"
        />
        <p>
          <Rich>{t.frameRun()}</Rich>
        </p>
        <p>
          <Rich>{t.frameBatch()}</Rich>
        </p>
        <p>
          <Rich>{t.frameLatest()}</Rich>
        </p>
      </DocSection>

      <DocSection id="refused" title={t.refusedTitle}>
        <p>
          <Rich>{t.refusedMs()}</Rich>
        </p>
        <p>
          <Rich>{t.refusedTimeout()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
