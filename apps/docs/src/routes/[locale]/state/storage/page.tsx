import { Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Playground } from '../../../../components/playground';
import { Rich } from '../../../../components/rich';
import { CountsDemo } from '../../../../demos/state/storage/counts-demo';
import * as m from '../../../../messages';

const t = m.stateStorage;

const LOCAL = `import { field } from '@k8ordo/field';
import { defineLocalState } from '@k8ordo/state';

export const prefs = defineLocalState('prefs', {
  fields: {
    view: field.enum(['grid', 'table'], { default: 'grid' }),
    pageSize: field.integer({ min: 1, default: 20 }),
  },
});`;

const LOCAL_USE = `const [{ view }, update] = useAppState(prefs, ['view']);

update({ view: 'table' });`;

const SESSION = `import { field } from '@k8ordo/field';
import { defineSessionState } from '@k8ordo/state';

export const notices = defineSessionState('notices', {
  fields: { dismissed: field.list(field.string()) },
});`;

const MEMORY = `import { defineMemoryState } from '@k8ordo/state';

export const palette = defineMemoryState('command-palette', {
  initial: { open: false, query: '' },
});

type Panel = { tab: 'logs' | 'network' };

export const panel = defineMemoryState<Panel>('debug-panel', {
  initial: { tab: 'logs' },
});`;

export default function StateStoragePage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/state/storage">
      <DocSection id="local" title={t.localTitle}>
        <CodeBlock code={LOCAL} lang="ts" title="prefs.ts" />
        <CodeBlock code={LOCAL_USE} lang="tsx" title="view-switch.tsx" />
        <p>
          <Rich>{t.localRow()}</Rich>
        </p>
        <p>
          <Rich>{t.localJson()}</Rich>
        </p>
        <p>
          <Rich>{t.localServer()}</Rich>
          <Rich>{t.localServerCookie()}</Rich>
          <LocaleAnchor path="/:locale/state/cookie">
            {m.state.navCookie()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
          <Rich>{t.localServerHydration()}</Rich>
          <LocaleAnchor path="/:locale/state/before-hydration">
            {m.state.navBeforeHydration()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="tabs" title={t.tabsTitle}>
        <p>
          <Rich>{t.tabsKeys()}</Rich>
        </p>
      </DocSection>

      <DocSection id="session" title={t.sessionTitle}>
        <CodeBlock code={SESSION} lang="ts" title="notices.ts" />
        <p>
          <Rich>{t.sessionLifetime()}</Rich>
        </p>
        <p>
          <Rich>{t.sessionSame()}</Rich>
          <LocaleAnchor path="/:locale/state/migrate">
            {m.state.navMigrate()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
        <p>
          <Rich>{t.sessionKinds()}</Rich>
          <LocaleAnchor path="/:locale/state/places">
            {m.state.navPlaces()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
        </p>
      </DocSection>

      <DocSection id="memory" title={t.memoryTitle}>
        <CodeBlock
          code={MEMORY}
          lang="ts"
          marks={{ 9: 'highlight' }}
          title="palette.ts"
        />
        <p>
          <Rich>{t.memoryNoFields()}</Rich>
        </p>
        <p>
          <Rich>{t.memoryEach()}</Rich>
          <LocaleAnchor path="/:locale/state/updates">
            {m.state.navUpdates()}
          </LocaleAnchor>
          <Rich>{t.see()}</Rich>
          <Rich>{t.memoryServer()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.memoryImmutable()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <Playground
        description={t.demoDescription}
        id="demo"
        steps={t.demoSteps}
        title={t.demoTitle}
      >
        <CountsDemo />
      </Playground>
    </DocPage>
  );
}
