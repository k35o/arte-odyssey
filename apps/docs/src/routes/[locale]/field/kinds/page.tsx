import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.fieldKinds;

const TEXT = `field.string({ minLength: 2, maxLength: 20, pattern: '[a-z0-9-]+' });
field.email({ maxLength: 254 });
field.url();
field.tel();
field.password({ minLength: 8 });`;

const NUMBER = `field.number({ min: 0, max: 1, step: 0.1 });
field.integer({ min: 1, default: 1 });`;

const CHOICE = `field.boolean();
field.enum(['new', 'price'], { default: 'new' });`;

const TIME = `field.date({ min: '2026-01-01' });
field.time({ max: '18:00' });
field.datetime();`;

const FILE = `field.file({ accept: 'image/*' });`;

const LIST = `field.list(field.enum(['sale', 'new']), { max: 2 });
field.object({
  name: field.string(),
  quantity: field.integer({ min: 1, default: 1 }),
});`;

const COMMON = `field.string({
  required: true,
  minLength: 8,
  messages: { tooShort: 'At least 8 characters' },
});`;

const ABSENT = `field.integer(); // number | undefined
field.integer({ default: 1 }); // number
field.integer({ required: true }); // number
field.string(); // string`;

const REFUSED = `field.integer({ min: 2, max: 1 });
// field.integer: min 2 is above max 1

field.integer({ min: 1, default: 0 });
// field.integer: default 0 is refused by its own constraints (rangeUnderflow)`;

export default function FieldKindsPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/field/kinds">
      <DocSection id="text" title={t.textTitle}>
        <CodeBlock code={TEXT} lang="ts" />
        <p>
          <Rich>{t.textKinds()}</Rich>
        </p>
        <p>
          <Rich>{t.textLength()}</Rich>
        </p>
        <p>
          <Rich>{t.textPassword()}</Rich>
        </p>
      </DocSection>

      <DocSection id="number" title={t.numberTitle}>
        <CodeBlock code={NUMBER} lang="ts" />
        <p>
          <Rich>{t.numberSpelling()}</Rich>
        </p>
        <p>
          <Rich>{t.numberStep()}</Rich>
        </p>
      </DocSection>

      <DocSection id="choice" title={t.choiceTitle}>
        <CodeBlock code={CHOICE} lang="ts" />
        <p>
          <Rich>{t.choiceBoolean()}</Rich>
        </p>
        <p>
          <Rich>{t.choiceEnum()}</Rich>
        </p>
      </DocSection>

      <DocSection id="time" title={t.timeTitle}>
        <CodeBlock code={TIME} lang="ts" />
        <p>
          <Rich>{t.timeString()}</Rich>
        </p>
        <p>
          <Rich>{t.timeRange()}</Rich>
        </p>
      </DocSection>

      <DocSection id="file" title={t.fileTitle}>
        <CodeBlock code={FILE} lang="ts" />
        <p>
          <Rich>{t.fileRead()}</Rich>
        </p>
      </DocSection>

      <DocSection id="list" title={t.listTitle}>
        <CodeBlock code={LIST} lang="ts" />
        <p>
          <Rich>{t.listRead()}</Rich>
        </p>
        <p>
          <Rich>{t.listObject()}</Rich>
        </p>
      </DocSection>

      <DocSection id="common" title={t.commonTitle}>
        <CodeBlock
          code={COMMON}
          lang="ts"
          marks={{ 2: 'highlight', 4: 'highlight' }}
        />
        <p>
          <Rich>{t.commonRequired()}</Rich>
        </p>
        <p>
          <Rich>{t.commonMessages()}</Rich>
        </p>
        <p>
          <Rich>{t.commonList()}</Rich>
        </p>
      </DocSection>

      <DocSection id="absent" title={t.absentTitle}>
        <CodeBlock code={ABSENT} lang="ts" />
        <p>
          <Rich>{t.absentWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.absentReads()}</Rich>
        </p>
        <p>
          <Rich>{t.absentType()}</Rich>
        </p>
      </DocSection>

      <DocSection id="refused" title={t.refusedTitle}>
        <CodeBlock code={REFUSED} lang="ts" />
        <p>
          <Rich>{t.refusedWhat()}</Rich>
        </p>
        <p>
          <Rich>{t.refusedType()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
