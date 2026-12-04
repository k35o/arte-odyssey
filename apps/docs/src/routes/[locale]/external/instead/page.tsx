import { CodeBlock } from '../../../../components/code-block';
import {
  DocPage,
  DocSection,
  DocSubsection,
} from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalInstead;

const TITLE = `export function TalkPage({ talk }: { talk: Talk }) {
  return (
    <article>
      <title>{talk.title}</title>
      <meta content={talk.summary} name="description" />
      <h1>{talk.title}</h1>
    </article>
  );
}`;

const COMPUTED = `const visible = todos.filter((todo) => showDone || !todo.done);`;

const DATA_SERVER = `import { Suspense } from 'react';

import { getComments } from '../lib/comments';
import { Comments } from './comments';

export function Talk({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<p>Loading comments…</p>}>
      <Comments comments={getComments(slug)} />
    </Suspense>
  );
}`;

const DATA_CLIENT = `'use client';

import { use } from 'react';

type Props = { comments: Promise<Comment[]> };

export function Comments({ comments }: Props) {
  return <CommentList items={use(comments)} />;
}`;

const ACTION = `const [error, action, isPending] = useActionState(subscribe, null);

<form action={action}>
  <input name="email" type="email" />
  <button disabled={isPending} type="submit">
    Subscribe
  </button>
  {error}
</form>;`;

const LAYOUT = `.sidebar {
  display: none;

  @media (width >= 48rem) {
    display: block;
  }
}

.card {
  container-type: inline-size;
}

@container (inline-size >= 30rem) {
  .body {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}`;

const POPOVER = `<button popoverTarget="menu" type="button">
  Menu
</button>
<div id="menu" popover="auto">
  <MenuItems />
</div>`;

export default function ExternalInsteadPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/external/instead">
      <DocSection id="react" title={t.reactTitle}>
        <DocSubsection id="title" title={t.titleTitle}>
          <CodeBlock
            code={TITLE}
            lang="tsx"
            marks={{ 4: 'highlight', 5: 'highlight' }}
            title="src/components/talk-page.tsx"
          />
          <p>
            <Rich>{t.titleHoist()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="computed" title={t.computedTitle}>
          <CodeBlock code={COMPUTED} lang="tsx" title="todo-list.tsx" />
          <p>
            <Rich>{t.computedRender()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="handler" title={t.handlerTitle}>
          <p>
            <Rich>{t.handlerBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="data" title={t.dataTitle}>
          <CodeBlock
            code={DATA_SERVER}
            lang="tsx"
            marks={{ 9: 'highlight' }}
            title="src/components/talk.tsx"
          />
          <CodeBlock
            code={DATA_CLIENT}
            lang="tsx"
            marks={{ 8: 'highlight' }}
            title="src/components/comments.tsx"
          />
          <p>
            <Rich>{t.dataPromise()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="action" title={t.actionTitle}>
          <CodeBlock
            code={ACTION}
            lang="tsx"
            marks={{ 1: 'highlight', 3: 'highlight' }}
            title="subscribe-form.tsx"
          />
          <p>
            <Rich>{t.actionBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="error" title={t.errorTitle}>
          <p>
            <Rich>{t.errorBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="effect-event" title={t.effectEventTitle}>
          <p>
            <Rich>{t.effectEventBody()}</Rich>
          </p>
        </DocSubsection>
      </DocSection>

      <DocSection id="platform" title={t.platformTitle}>
        <DocSubsection id="element" title={t.elementTitle}>
          <p>
            <Rich>{t.elementBody()}</Rich>
            <LocaleAnchor path="/:locale/external/events">
              {m.external.navEvents()}
            </LocaleAnchor>
            <Rich>{t.see()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="scroll" title={t.scrollTitle}>
          <p>
            <Rich>{t.scrollBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="layout" title={t.layoutTitle}>
          <CodeBlock code={LAYOUT} lang="css" title="layout.module.css" />
          <p>
            <Rich>{t.layoutBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="disclosure" title={t.disclosureTitle}>
          <CodeBlock
            code={POPOVER}
            lang="tsx"
            marks={{ 1: 'highlight', 4: 'highlight' }}
            title="menu.tsx"
          />
          <p>
            <Rich>{t.disclosureBody()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="browser-only" title={t.browserOnlyTitle}>
          <p>
            <Rich>{t.browserOnlyBody()}</Rich>
            <LocaleAnchor path="/:locale/external/browser-state">
              {m.external.navBrowserState()}
            </LocaleAnchor>
            <Rich>{t.see()}</Rich>
          </p>
        </DocSubsection>
        <DocSubsection id="service-worker" title={t.serviceWorkerTitle}>
          <p>
            <Rich>{t.serviceWorkerBody()}</Rich>
          </p>
        </DocSubsection>
      </DocSection>

      <DocSection id="packages" title={t.packagesTitle}>
        <p>
          <Rich>{t.packagesLead()}</Rich>
        </p>
        <ul>
          {[
            t.packagesState,
            t.packagesColorScheme,
            t.packagesRouter,
            t.packagesUi,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="missing" title={t.missingTitle}>
        <p>
          <Rich>{t.missingMount()}</Rich>
        </p>
        <p>
          <Rich>{t.missingState()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
