import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.fieldReading;

const READ = `import { field, read } from '@k8ordo/field';

const body = field.object({
  title: field.string({ required: true, maxLength: 80 }),
  tags: field.list(field.string()),
});

const { value, issues } = read(body, await request.json());`;

const WRITE = `import { field, write } from '@k8ordo/field';

const page = field.integer({ min: 1, default: 1 });

write(page, 2); // ['2']
write(page, 1); // []
write(field.list(field.string()), ['a', 'b']); // ['a', 'b']
write(page, '2'); // null`;

const EXPLAIN = `import { explain } from '@k8ordo/field';

for (const issue of issues) {
  console.error(\`\${issue.path.join('.')}: \${explain(issue)}\`);
}
// title: is missing`;

const FLAGS = [
  'flagValueMissing',
  'flagTypeMismatch',
  'flagBadInput',
  'flagLength',
  'flagPattern',
  'flagRange',
  'flagStep',
  'flagCount',
] as const;

export default function FieldReadingPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/field/reading">
      <DocSection id="read" title={t.readTitle}>
        <CodeBlock code={READ} lang="ts" marks={{ 8: 'highlight' }} />
        <p>
          <Rich>{t.readInput()}</Rich>
        </p>
        <p>
          <Rich>{t.readResult()}</Rich>
        </p>
        <p>
          <Rich>{t.readType()}</Rich>
        </p>
        <p>
          <Rich>{t.readNoThrow()}</Rich>
        </p>
      </DocSection>

      <DocSection id="write" title={t.writeTitle}>
        <CodeBlock code={WRITE} lang="ts" />
        <p>
          <Rich>{t.writeStrings()}</Rich>
        </p>
        <p>
          <Rich>{t.writeNull()}</Rich>
        </p>
      </DocSection>

      <DocSection id="explain" title={t.explainTitle}>
        <CodeBlock code={EXPLAIN} lang="ts" />
        <p>
          <Rich>{t.explainLog()}</Rich>
        </p>
        <p>
          <Rich>{t.explainVisitor()}</Rich>
        </p>
      </DocSection>

      <DocSection id="flags" title={t.flagsTitle}>
        <p>
          <Rich>{t.flagsNames()}</Rich>
        </p>
        <ul>
          {FLAGS.map((key) => (
            <li key={key}>
              <Rich>{t[key]()}</Rich>
            </li>
          ))}
        </ul>
      </DocSection>
    </DocPage>
  );
}
