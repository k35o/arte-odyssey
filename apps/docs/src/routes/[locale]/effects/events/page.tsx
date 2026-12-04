import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.effectsEvents;

const WINDOW = `'use client';

import { useWindowEvent } from '@k8ordo/effects';

export function Slides({ index, onMove }: SlidesProps) {
  useWindowEvent('keydown', (event) => {
    if (event.key === 'ArrowRight') onMove(index + 1);
    if (event.key === 'ArrowLeft') onMove(index - 1);
  });

  return <Slide index={index} />;
}`;

const DOCUMENT = `useDocumentEvent('visibilitychange', () => {
  if (document.visibilityState === 'hidden') save(draft);
});`;

const STOP = `useWindowEvent(presenting ? 'keydown' : null, (event) => {
  if (event.key === 'Escape') setPresenting(false);
});`;

const ELEMENT = `<ul
  ref={(list) => {
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => {
      observer.disconnect();
    };
  }}
/>`;

export default function EffectsEventsPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/effects/events">
      <DocSection id="window" title={t.windowTitle}>
        <CodeBlock
          callouts={{ 7: t.windowLatestCallout() }}
          code={WINDOW}
          lang="tsx"
          marks={{ 6: 'highlight', 7: 'highlight', 8: 'highlight' }}
          title="src/components/slides.tsx"
        />
        <p>
          <Rich>{t.windowOnce()}</Rich>
        </p>
        <p>
          <Rich>{t.windowLatest()}</Rich>
        </p>
        <p>
          <Rich>{t.windowTypes()}</Rich>
        </p>
      </DocSection>

      <DocSection id="document" title={t.documentTitle}>
        <CodeBlock code={DOCUMENT} lang="tsx" title="draft-editor.tsx" />
        <p>
          <Rich>{t.documentSame()}</Rich>
        </p>
      </DocSection>

      <DocSection id="stop" title={t.stopTitle}>
        <CodeBlock
          code={STOP}
          lang="tsx"
          marks={{ 1: 'highlight' }}
          title="presentation.tsx"
        />
        <p>
          <Rich>{t.stopNull()}</Rich>
        </p>
      </DocSection>

      <DocSection id="elements" title={t.elementsTitle}>
        <CodeBlock
          callouts={{ 5: t.elementsCleanupCallout() }}
          code={ELEMENT}
          lang="tsx"
          marks={{ 5: 'highlight', 6: 'highlight', 7: 'highlight' }}
          title="measured-list.tsx"
        />
        <p>
          <Rich>{t.elementsTargets()}</Rich>
        </p>
        <p>
          <Rich>{t.elementsRef()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
