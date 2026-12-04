import { Note, Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.statePlaces;

const SIX = `import { field } from '@k8ordo/field';
import {
  defineCookieState,
  defineLocalState,
  defineMemoryState,
  definePageState,
  defineSessionState,
} from '@k8ordo/state';

export const listState = definePageState('product-list', {
  url: {
    page: field.integer({ min: 1, default: 1 }),
  },
  entry: {
    expanded: field.list(field.string()),
  },
});

export const prefs = defineLocalState('prefs', {
  fields: {
    view: field.enum(['grid', 'table'], { default: 'grid' }),
  },
});

export const notices = defineSessionState('notices', {
  fields: { dismissed: field.list(field.string()) },
});

export const density = defineCookieState('density', {
  fields: {
    density: field.enum(['comfortable', 'compact'], {
      default: 'comfortable',
    }),
  },
});

export const palette = defineMemoryState('command-palette', {
  initial: { open: false },
});`;

const ABSENCE = `export const prefs = defineLocalState('prefs', {
  fields: {
    view: field.enum(['grid', 'table'], { default: 'grid' }),
    pageSize: field.integer({ min: 1 }),
  },
});`;

export default function StatePlacesPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/state/places">
      <DocSection id="six" title={t.sixTitle}>
        <CodeBlock code={SIX} lang="ts" title="src/state.ts" />
        <p>
          <Rich>{t.sixFunction()}</Rich>
        </p>
        <ul>
          {[
            t.sixUrl,
            t.sixEntry,
            t.sixHash,
            t.sixLocal,
            t.sixSession,
            t.sixCookie,
            t.sixMemory,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <p>
          <Rich>{t.sixSameHook()}</Rich>
        </p>
      </DocSection>

      <DocSection id="scope" title={t.scopeTitle}>
        <p>
          <Rich>{t.scopePage()}</Rich>
        </p>
        <p>
          <Rich>{t.scopeApp()}</Rich>
        </p>
      </DocSection>

      <DocSection id="choose" title={t.chooseTitle}>
        <p>
          <Rich>{t.chooseOrder()}</Rich>
        </p>
        <ol>
          {[
            t.chooseUrl,
            t.chooseEntry,
            t.choosePreference,
            t.chooseSession,
            t.chooseMemory,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ol>
        <Pitfall>
          <p>
            <Rich>{t.chooseSecret()}</Rich>
            <LocaleAnchor path="/:locale/state/cookie">
              {m.state.navCookie()}
            </LocaleAnchor>
            <Rich>{t.see()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="key" title={t.keyTitle}>
        <p>
          <Rich>{t.keyFirstArgument()}</Rich>
        </p>
        <ul>
          {[t.keyPage, t.keyStorage, t.keyCookie, t.keyRegistry].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <p>
          <Rich>{t.keyRename()}</Rich>
        </p>
        <p>
          <Rich>{t.keyShared()}</Rich>
        </p>
        <Note>
          <p>
            <Rich>{t.keyColorScheme()}</Rich>
          </p>
        </Note>
      </DocSection>

      <DocSection id="schema" title={t.fieldsTitle}>
        <CodeBlock
          code={ABSENCE}
          lang="ts"
          marks={{ 4: 'highlight' }}
          title="src/state.ts"
        />
        <p>
          <Rich>{t.fieldsInput()}</Rich>
        </p>
        <p>
          <Rich>{t.fieldsAbsence()}</Rich>
        </p>
        <p>
          <Rich>{t.fieldsMemory()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
