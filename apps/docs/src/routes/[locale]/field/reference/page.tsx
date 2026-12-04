import { ApiEntry } from '../../../../components/api-entry';
import { DocPage } from '../../../../components/doc-page';
import * as m from '../../../../messages';

const t = m.fieldReference;
const FROM = '@k8ordo/field';

const FIELD_OPTIONS = [
  { name: 'required', type: 'boolean', description: t.fieldRequired },
  { name: 'default', type: 'value', description: t.fieldDefault },
  {
    name: 'minLength / maxLength',
    type: 'number',
    description: t.fieldLength,
  },
  { name: 'pattern', type: 'string', description: t.fieldPattern },
  { name: 'min / max', type: 'number | string', description: t.fieldRange },
  { name: 'step', type: 'number', description: t.fieldStep },
  { name: 'accept', type: 'string', description: t.fieldAccept },
  {
    name: 'messages',
    type: 'FieldMessages',
    description: t.fieldMessages,
  },
] as const;

export default function FieldReferencePage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/field/reference">
      <ApiEntry
        caveats={t.fieldCaveats}
        fields={FIELD_OPTIONS}
        from={FROM}
        id="field"
        name="field"
        signature={`field.string(options?)    field.email(options?)
field.url(options?)       field.tel(options?)
field.password(options?)
field.number(options?)    field.integer(options?)
field.boolean(options?)   field.enum(values, options?)
field.date(options?)      field.time(options?)
field.datetime(options?)  field.file(options?)
field.list(item, options?)
field.object(fields)`}
        summary={t.fieldSummary}
      />

      <ApiEntry
        from={FROM}
        id="read"
        name="read"
        params={[
          {
            name: 'declaration',
            type: 'FieldData',
            description: t.readDeclaration,
          },
          { name: 'input', type: 'unknown', description: t.readInput },
        ]}
        returns={{
          type: '{ value: unknown; issues: readonly Issue[] }',
          description: t.readReturns,
        }}
        signature="read(declaration, input): Reading"
        summary={t.readSummary}
      />

      <ApiEntry
        from={FROM}
        id="write"
        name="write"
        params={[
          {
            name: 'declaration',
            type: 'FieldData',
            description: t.readDeclaration,
          },
          { name: 'value', type: 'unknown', description: t.writeValue },
        ]}
        returns={{
          type: 'readonly string[] | null',
          description: t.writeReturns,
        }}
        signature="write(declaration, value): readonly string[] | null"
        summary={t.writeSummary}
      />

      <ApiEntry
        from={FROM}
        id="explain"
        name="explain"
        params={[{ name: 'issue', type: 'Issue', description: t.explainIssue }]}
        returns={{ type: 'string', description: t.explainReturns }}
        signature="explain(issue): string"
        summary={t.explainSummary}
      />

      <ApiEntry
        fields={[
          {
            name: 'path',
            type: 'ReadonlyArray<string | number>',
            description: t.issuePath,
          },
          { name: 'flag', type: 'Flag', description: t.issueFlag },
          { name: 'field', type: 'FieldData', description: t.issueField },
        ]}
        from={FROM}
        id="issue"
        name="Issue"
        signature="type Issue = { path; flag; field }"
        summary={t.issueSummary}
      />

      <ApiEntry
        from={FROM}
        id="values-of"
        name="ValuesOf"
        signature={`type ValuesOf<Fields>
type ValueOf<F>`}
        summary={t.valuesOfSummary}
      />

      <ApiEntry
        from={FROM}
        id="field-type"
        name="Field"
        signature="type Field<Value = unknown, Data extends FieldData = FieldData>"
        summary={t.fieldTypeSummary}
      />
    </DocPage>
  );
}
