import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { PackageInstall } from '../../../../components/install';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.fieldGetStarted;

const DECLARE = `import { field } from '@k8ordo/field';

export const filter = {
  q: field.string({ maxLength: 100 }),
  page: field.integer({ min: 1, default: 1 }),
  sort: field.enum(['new', 'price'], { default: 'new' }),
};`;

const TYPE = `import type { ValuesOf } from '@k8ordo/field';

import { filter } from './filter';

export type Filter = ValuesOf<typeof filter>;
// { q: string; page: number; sort: 'new' | 'price' }`;

const READ = `import { field, read } from '@k8ordo/field';

import { filter } from './filter';

const { value, issues } = read(field.object(filter), {
  q: 'shoes',
  page: '0',
});
// value:  { q: 'shoes', page: 1, sort: 'new' }
// issues: [{ path: ['page'], flag: 'rangeUnderflow', field: … }]`;

export default function FieldGetStartedPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/field/get-started">
      <DocSection id="install" title={t.installTitle}>
        <PackageInstall name="@k8ordo/field" />
        <p>
          <Rich>{t.installNothing()}</Rich>
        </p>
      </DocSection>

      <DocSection id="declare" title={t.declareTitle}>
        <CodeBlock
          callouts={{ 6: t.declareEnumCallout() }}
          code={DECLARE}
          lang="ts"
          marks={{ 4: 'highlight', 5: 'highlight', 6: 'highlight' }}
          title="src/lib/filter.ts"
        />
        <p>
          <Rich>{t.declareBuilder()}</Rich>
        </p>
        <p>
          <Rich>{t.declareData()}</Rich>
        </p>
      </DocSection>

      <DocSection id="type" title={t.typeTitle}>
        <CodeBlock code={TYPE} lang="ts" marks={{ 5: 'highlight' }} />
        <p>
          <Rich>{t.typeValuesOf()}</Rich>
        </p>
        <p>
          <Rich>{t.typeAbsent()}</Rich>
        </p>
      </DocSection>

      <DocSection id="read" title={t.readTitle}>
        <CodeBlock code={READ} lang="ts" marks={{ 5: 'highlight' }} />
        <p>
          <Rich>{t.readIssues()}</Rich>
        </p>
        <p>
          <Rich>{t.readFlag()}</Rich>
        </p>
      </DocSection>

      <DocSection id="hand" title={t.handTitle}>
        <p>
          <Rich>{t.handIntro()}</Rich>
        </p>
        <ul>
          <li>
            <Rich>{t.handState()}</Rich>
            <LocaleAnchor path="/:locale/state/get-started">
              <code>@k8ordo/state</code>
            </LocaleAnchor>
          </li>
          <li>
            <Rich>{t.handForm()}</Rich>
            <LocaleAnchor path="/:locale/form/get-started">
              <code>@k8ordo/form</code>
            </LocaleAnchor>
          </li>
          <li>
            <Rich>{t.handFramework()}</Rich>
            <LocaleAnchor path="/:locale/framework/params">
              <code>@k8ordo/framework</code>
            </LocaleAnchor>
          </li>
        </ul>
        <p>
          <Rich>{t.handRange()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
