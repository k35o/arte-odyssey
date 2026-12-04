import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Playground } from '../../../../components/playground';
import { Rich } from '../../../../components/rich';
import { QueryDemo } from '../../../../demos/state/url/query-demo';
import * as m from '../../../../messages';

const t = m.stateUrl;

const ABSENCE = `page: field.integer({ min: 1, default: 1 }),
sort: field.enum(['price', 'name']),`;

const CATALOG = `import { field } from '@k8ordo/field';
import { definePageState } from '@k8ordo/state';

export const catalogState = definePageState('catalog', {
  url: {
    q: field.string(),
    page: field.integer({ min: 1, default: 1 }),
    inStock: field.boolean(),
    tags: field.list(field.enum(['sale', 'new'])),
  },
});`;

const LIST = `tags: field.list(field.string(), { default: ['sale'] }),
tags: field.list(field.string()),`;

const OBJECT = `price: field.object({ min: field.number(), max: field.number() }),
min: field.number(),
max: field.number(),`;

const SALVAGE = `const read = (query: string) =>
  catalogState.parseUrl(new URLSearchParams(query));

read('q=lamp&page=0');
// { q: 'lamp', page: 1, inStock: false, tags: [] }

read('page=abc&inStock=true');
// { q: '', page: 1, inStock: true, tags: [] }

read('inStock=yes');
// { q: '', page: 1, inStock: false, tags: [] }

read('tags=sale&tags=old');
// { q: '', page: 1, inStock: false, tags: ['sale'] }

read('q=red&q=blue');
// { q: 'red', page: 1, inStock: false, tags: [] }`;

const COMBINATION = `export const priceState = definePageState('price', {
  url: {
    min: field.number({ min: 0, default: 0 }),
    max: field.number({ min: 0, default: 1000 }),
  },
});

priceState.parseUrl(new URLSearchParams('min=500&max=100'));
// { min: 500, max: 100 }`;

const CANONICAL = `catalogState.href('', { page: 1, tags: ['sale'] });
// '?tags=sale'

catalogState.href('', { tags: ['sale'], q: 'desk lamp' });
// '?q=desk+lamp&tags=sale'`;

export default function StateUrlPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/state/url">
      <DocSection id="absence" title={t.absenceTitle}>
        <CodeBlock code={ABSENCE} lang="ts" />
        <p>
          <Rich>{t.absenceDefault()}</Rich>
        </p>
        <p>
          <Rich>{t.absenceEmpty()}</Rich>
        </p>
      </DocSection>

      <DocSection id="types" title={t.typesTitle}>
        <CodeBlock code={CATALOG} lang="ts" title="catalog-state.ts" />
        <p>
          <Rich>{t.typesLead()}</Rich>
        </p>
        <ul>
          {[
            t.typesString,
            t.typesNumber,
            t.typesBoolean,
            t.typesDate,
            t.typesList,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <p>
          <Rich>{t.typesRepeated()}</Rich>
        </p>
      </DocSection>

      <DocSection id="refused" title={t.refusedTitle}>
        <CodeBlock code={LIST} lang="ts" marks={{ 1: 'remove', 2: 'add' }} />
        <p>
          <Rich>{t.refusedList()}</Rich>
        </p>
        <CodeBlock
          code={OBJECT}
          lang="ts"
          marks={{ 1: 'remove', 2: 'add', 3: 'add' }}
        />
        <p>
          <Rich>{t.refusedObject()}</Rich>
        </p>
        <p>
          <Rich>{t.refusedWrite()}</Rich>
        </p>
      </DocSection>

      <DocSection id="salvage" title={t.salvageTitle}>
        <CodeBlock code={SALVAGE} lang="ts" />
        <p>
          <Rich>{t.salvageField()}</Rich>
        </p>
        <p>
          <Rich>{t.salvageList()}</Rich>
        </p>
        <CodeBlock
          code={COMBINATION}
          lang="ts"
          marks={{ 9: 'highlight' }}
          title="price-state.ts"
        />
        <p>
          <Rich>{t.salvageCombination()}</Rich>
        </p>
      </DocSection>

      <DocSection id="canonical" title={t.canonicalTitle}>
        <CodeBlock code={CANONICAL} lang="ts" />
        <p>
          <Rich>{t.canonicalOmit()}</Rich>
        </p>
        <p>
          <Rich>{t.canonicalOrder()}</Rich>
        </p>
        <p>
          <Rich>{t.canonicalForm()}</Rich>
        </p>
      </DocSection>

      <Playground
        description={t.demoDescription}
        id="demo"
        steps={t.demoSteps}
        title={t.demoTitle}
      >
        <QueryDemo />
      </Playground>
    </DocPage>
  );
}
