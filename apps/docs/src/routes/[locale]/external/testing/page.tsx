import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalTesting;

const RESET = `import { resetResources } from '@k8ordo/external/testing';
import { afterEach } from 'vitest';

afterEach(() => {
  resetResources();
});`;

const TIMERS = `import { afterEach, beforeEach, vi } from 'vitest';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});`;

const OFFLINE = `import { afterEach } from 'vitest';

const goOffline = () => {
  Object.defineProperty(navigator, 'onLine', {
    configurable: true,
    get: () => false,
  });
  window.dispatchEvent(new Event('offline'));
};

afterEach(() => {
  Reflect.deleteProperty(navigator, 'onLine');
});`;

export default function ExternalTestingPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/external/testing">
      <DocSection id="resources" title={t.resourcesTitle}>
        <CodeBlock code={RESET} lang="ts" marks={{ 5: 'highlight' }} />
        <p>
          <Rich>{t.resourcesKeep()}</Rich>
        </p>
        <p>
          <Rich>{t.resourcesWhen()}</Rich>
        </p>
      </DocSection>

      <DocSection id="others" title={t.othersTitle}>
        <p>
          <Rich>{t.othersNothing()}</Rich>
        </p>
      </DocSection>

      <DocSection id="timers" title={t.timersTitle}>
        <CodeBlock code={TIMERS} lang="ts" marks={{ 4: 'highlight' }} />
        <p>
          <Rich>{t.timersFake()}</Rich>
        </p>
        <p>
          <Rich>{t.timersAsync()}</Rich>
        </p>
      </DocSection>

      <DocSection id="online" title={t.onlineTitle}>
        <CodeBlock
          code={OFFLINE}
          lang="ts"
          marks={{ 4: 'highlight', 8: 'highlight', 12: 'highlight' }}
        />
        <p>
          <Rich>{t.onlineDefine()}</Rich>
        </p>
        <p>
          <Rich>{t.onlineRestore()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
