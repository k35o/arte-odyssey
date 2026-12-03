import type { Message } from '@k8ordo/i18n';

import { Pitfall } from '../../../../../components/callout';
import { DocPage, DocSection } from '../../../../../components/doc-page';
import { Rich } from '../../../../../components/rich';
import * as m from '../../../../../messages';

const t = m.formReferenceSchema;

const List = ({ items }: { items: readonly Message[] }) => (
  <ul>
    {items.map((item) => (
      <li key={item()}>
        <Rich>{item()}</Rich>
      </li>
    ))}
  </ul>
);

export default function FormReferenceSchemaPage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/form/reference/schema"
    >
      <DocSection id="types" title={t.typesTitle}>
        <p>
          <Rich>{t.typesLead()}</Rich>
        </p>
        <List
          items={[
            t.typeString,
            t.typeEmailUrl,
            t.typeDate,
            t.typeDatetime,
            t.typeNumber,
            t.typeBoolean,
            t.typeFile,
            t.typePassword,
            t.typeEnum,
            t.typeEnumArray,
            t.typeList,
            t.typeObject,
          ]}
        />
        <p>
          <Rich>{t.typesInput()}</Rich>
        </p>
      </DocSection>

      <DocSection id="attributes" title={t.attrsTitle}>
        <p>
          <Rich>{t.attrsLead()}</Rich>
        </p>
        <List
          items={[
            t.attrLength,
            t.attrPattern,
            t.attrRange,
            t.attrStep,
            t.attrAccept,
            t.attrRequired,
            t.attrDefault,
          ]}
        />
      </DocSection>

      <DocSection id="empty" title={t.emptyTitle}>
        <p>
          <Rich>{t.emptyLead()}</Rich>
        </p>
        <List
          items={[
            t.emptyText,
            t.emptyCheckbox,
            t.emptyNothing,
            t.emptyUnselected,
            t.emptyGroup,
            t.emptyRequired,
          ]}
        />
      </DocSection>

      <DocSection id="dropped" title={t.droppedTitle}>
        <p>
          <Rich>{t.droppedLead()}</Rich>
        </p>
        <List
          items={[
            t.droppedGroupMin,
            t.droppedTextarea,
            t.droppedTextType,
            t.droppedAction,
          ]}
        />
        <Pitfall>
          <p>
            <Rich>{t.droppedNowhere()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="refused" title={t.refusedTitle}>
        <p>
          <Rich>{t.refusedLead()}</Rich>
        </p>
        <List
          items={[
            t.refusedListOfLists,
            t.refusedNested,
            t.refusedKey,
            t.refusedBooleanDefault,
          ]}
        />
        <p>
          <Rich>{t.refusedBuilder()}</Rich>
        </p>
      </DocSection>

      <DocSection id="not-yet" title={t.notYetTitle}>
        <List items={[t.notYetFiles, t.notYetRowRules, t.notYetMask]} />
      </DocSection>
    </DocPage>
  );
}
