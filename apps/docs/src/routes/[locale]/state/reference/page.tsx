import { ApiEntry } from '../../../../components/api-entry';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage } from '../../../../components/doc-page';
import * as m from '../../../../messages';

const t = m.stateReference;
const FROM = '@k8ordo/state';

const PAGE_HREF = `<U extends string>(url: U, values?) =>
  U | \`\${U}?\${string}\` | \`\${U}#\${string}\``;

const PAGE_EXAMPLE = `export const listState = definePageState('product-list', {
  url: {
    page: field.integer({ min: 1, default: 1 }),
  },
  entry: {
    expanded: field.list(field.string()),
  },
});`;

const APP_STATE_EXAMPLE = `const [{ page }, update] = useAppState(listState, ['page']);

update({ page: page + 1 }, { history: 'push' });`;

const SEED_EXAMPLE = `<StateSeed cookies={await cookies()}>
  {children}
</StateSeed>`;

export default function StateReferencePage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/state/reference">
      <ApiEntry
        caveats={t.pageCaveats}
        fields={[
          { name: 'kind', type: "'page'", description: t.fieldKind },
          { name: 'key', type: 'string', description: t.fieldKey },
          { name: 'url', type: 'Url', description: t.pageUrl },
          { name: 'entry', type: 'Entry', description: t.pageEntry },
          { name: 'hash', type: 'Hash', description: t.pageHash },
          {
            name: 'parseUrl',
            type: '(input: UrlInput) => ValuesOf<Url>',
            description: t.pageParseUrl,
          },
          {
            name: 'href',
            type: PAGE_HREF,
            description: t.pageHref,
          },
        ]}
        from={FROM}
        id="define-page-state"
        name="definePageState"
        params={[
          { name: 'key', type: 'string', description: t.pageKeyParam },
          {
            name: 'config',
            type: '{ url?: UrlFields; entry?: StoredFields; hash?: HashField }',
            description: t.pageConfig,
          },
        ]}
        returns={{
          type: 'PageState<Url, Entry, Hash>',
          description: t.pageReturns,
        }}
        signature={`definePageState<Url, Entry, Hash>(
  key: string,
  config: { url?: Url; entry?: Entry; hash?: Hash },
): PageState<Url, Entry, Hash>`}
        summary={t.pageSummary}
      >
        <CodeBlock code={PAGE_EXAMPLE} lang="ts" title="src/state.ts" />
      </ApiEntry>

      <ApiEntry
        caveats={t.localCaveats}
        fields={[
          { name: 'kind', type: "'local'", description: t.fieldKind },
          { name: 'key', type: 'string', description: t.fieldKey },
          { name: 'fields', type: 'Fields', description: t.fieldFields },
          {
            name: 'storageKey',
            type: 'string',
            description: t.localStorageKey,
          },
          {
            name: 'inlineRead',
            type: '() => string',
            description: t.localInlineRead,
          },
        ]}
        from={FROM}
        id="define-local-state"
        name="defineLocalState"
        params={[
          { name: 'key', type: 'string', description: t.localKeyParam },
          {
            name: 'options',
            type: 'VersionedOptions<Fields>',
            description: t.versionedOptionsParam,
          },
        ]}
        returns={{ type: 'LocalState<Fields>', description: t.localReturns }}
        signature={`defineLocalState<Fields extends StoredFields>(
  key: string,
  options: { fields: Fields; version?; migrate? },
): LocalState<Fields>`}
        summary={t.localSummary}
      />

      <ApiEntry
        caveats={t.sessionCaveats}
        fields={[
          { name: 'kind', type: "'session'", description: t.fieldKind },
          { name: 'key', type: 'string', description: t.fieldKey },
          { name: 'fields', type: 'Fields', description: t.fieldFields },
          {
            name: 'storageKey',
            type: 'string',
            description: t.sessionStorageKey,
          },
          {
            name: 'inlineRead',
            type: '() => string',
            description: t.sessionInlineRead,
          },
        ]}
        from={FROM}
        id="define-session-state"
        name="defineSessionState"
        params={[
          { name: 'key', type: 'string', description: t.sessionKeyParam },
          {
            name: 'options',
            type: '{ fields: Fields }',
            description: t.fieldsParam,
          },
        ]}
        returns={{
          type: 'SessionState<Fields>',
          description: t.sessionReturns,
        }}
        signature={`defineSessionState<Fields extends StoredFields>(
  key: string,
  options: { fields: Fields },
): SessionState<Fields>`}
        summary={t.sessionSummary}
      />

      <ApiEntry
        caveats={t.cookieCaveats}
        fields={[
          { name: 'kind', type: "'cookie'", description: t.fieldKind },
          { name: 'key', type: 'string', description: t.fieldKey },
          { name: 'fields', type: 'Fields', description: t.fieldFields },
          {
            name: 'cookieName',
            type: 'string',
            description: t.cookieName,
          },
          {
            name: 'parseCookies',
            type: '(cookies: { get(name) }) => ValuesOf<Fields>',
            description: t.cookieParse,
          },
          {
            name: 'cookie',
            type: '(patch, current: { get(name) }) => [name, value, options]',
            description: t.cookieWrite,
          },
        ]}
        from={FROM}
        id="define-cookie-state"
        name="defineCookieState"
        params={[
          { name: 'key', type: 'string', description: t.cookieKeyParam },
          {
            name: 'options',
            type: 'VersionedOptions<Fields>',
            description: t.versionedOptionsParam,
          },
        ]}
        returns={{ type: 'CookieState<Fields>', description: t.cookieReturns }}
        signature={`defineCookieState<Fields extends StoredFields>(
  key: string,
  options: { fields: Fields; version?; migrate? },
): CookieState<Fields>`}
        summary={t.cookieSummary}
      />

      <ApiEntry
        caveats={t.memoryCaveats}
        fields={[
          { name: 'kind', type: "'memory'", description: t.fieldKind },
          { name: 'key', type: 'string', description: t.fieldKey },
          {
            name: 'initial',
            type: 'Readonly<Values>',
            description: t.memoryInitialField,
          },
        ]}
        from={FROM}
        id="define-memory-state"
        name="defineMemoryState"
        params={[
          { name: 'key', type: 'string', description: t.memoryKeyParam },
          {
            name: 'options',
            type: '{ initial: Values }',
            description: t.memoryInitial,
          },
        ]}
        returns={{
          type: 'MemoryState<Values>',
          description: t.memoryReturns,
        }}
        signature={`defineMemoryState<Values>(
  key: string,
  options: { initial: Values },
): MemoryState<Values>`}
        summary={t.memorySummary}
      />

      <ApiEntry
        caveats={t.appStateCaveats}
        from={FROM}
        id="use-app-state"
        name="useAppState"
        params={[
          { name: 'def', type: 'AnyState', description: t.appStateDef },
          {
            name: 'keys',
            type: 'readonly Key[]',
            description: t.appStateKeys,
          },
        ]}
        returns={{
          type: '[state, update]',
          description: t.appStateReturns,
        }}
        signature={`useAppState(def): [state, update]
useAppState(def, keys): [Pick<state, Key>, update]`}
        summary={t.appStateSummary}
      >
        <CodeBlock code={APP_STATE_EXAMPLE} lang="tsx" title="pager.tsx" />
      </ApiEntry>

      <ApiEntry
        caveats={t.seedCaveats}
        from={FROM}
        id="state-seed"
        name="StateSeed"
        params={[
          { name: 'search', type: 'UrlInput', description: t.seedSearch },
          {
            name: 'cookies',
            type: '{ getAll(): { name, value }[] }',
            description: t.seedCookies,
          },
          { name: 'children', type: 'ReactNode', description: t.seedChildren },
        ]}
        signature="StateSeed(props: StateSeedProps): ReactNode"
        summary={t.seedSummary}
      >
        <CodeBlock code={SEED_EXAMPLE} lang="tsx" title="app/layout.tsx" />
      </ApiEntry>

      <ApiEntry
        caveats={t.handleCaveats}
        fields={[
          {
            name: 'committed',
            type: 'Promise<void>',
            description: t.handleCommitted,
          },
          {
            name: 'finished',
            type: 'Promise<void>',
            description: t.handleFinished,
          },
        ]}
        from={FROM}
        id="update-handle"
        name="UpdateHandle"
        signature={`type UpdateHandle = {
  committed: Promise<void>;
  finished: Promise<void>;
};`}
        summary={t.handleSummary}
      />

      <ApiEntry
        caveats={t.optionsCaveats}
        fields={[
          {
            name: 'history',
            type: "'push' | 'replace'",
            description: t.optionsHistory,
          },
        ]}
        from={FROM}
        id="update-options"
        name="UpdateOptions"
        signature={`type UpdateOptions = {
  history?: 'push' | 'replace';
};`}
        summary={t.optionsSummary}
      />

      <ApiEntry
        caveats={t.versioningCaveats}
        fields={[
          { name: 'version', type: 'number', description: t.versioningVersion },
          {
            name: 'migrate',
            type: '(old, fromVersion) => values',
            description: t.versioningMigrate,
          },
        ]}
        from={FROM}
        id="versioning"
        name="Versioning"
        signature={`type Versioning<Fields> = {
  version: number;
  migrate: (
    old: Readonly<Record<string, unknown>>,
    fromVersion: number,
  ) => { readonly [Key in keyof Fields]?: unknown };
};`}
        summary={t.versioningSummary}
      />

      <ApiEntry
        caveats={t.resetCaveats}
        from={`${FROM}/testing`}
        id="reset-state-registry"
        name="resetState"
        signature="resetState(): void"
        summary={t.resetSummary}
      />

      <ApiEntry
        caveats={t.valuesOfCaveats}
        from={FROM}
        id="values-of"
        name="ValuesOf"
        signature={`type ValuesOf<Fields> = {
  -readonly [Key in keyof Fields]: ValueOf<Fields[Key]>;
};`}
        summary={t.valuesOfSummary}
      />

      <ApiEntry
        from={FROM}
        id="url-fields"
        name="UrlFields"
        signature={`type UrlFields = Readonly<Record<string, UrlField>>;
type UrlField =
  | Field<unknown, ScalarData>
  | Field<unknown, ListData & { item: ScalarData }>;
type HashField = Field<unknown, ScalarData>;`}
        summary={t.urlFieldsSummary}
      />

      <ApiEntry
        from={FROM}
        id="stored-fields"
        name="StoredFields"
        signature="type StoredFields = Readonly<Record<string, Field>>;"
        summary={t.storedFieldsSummary}
      />

      <ApiEntry
        from={FROM}
        id="url-input"
        name="UrlInput"
        signature={`type UrlInput =
  | URLSearchParams
  | Readonly<Record<string, string | readonly string[] | undefined>>;`}
        summary={t.urlInputSummary}
      />

      <ApiEntry
        from={FROM}
        id="update-fn"
        name="UpdateFn"
        signature={`type UpdateFn<Def extends AnyState> = (
  patch:
    | Partial<StateOf<Def>>
    | ((current: StateOf<Def>) => Partial<StateOf<Def>>),
  options?: UpdateOptions, // page state only
) => UpdateHandle;`}
        summary={t.updateFnSummary}
      />

      <ApiEntry
        from={FROM}
        id="slot-of"
        name="SlotOf"
        signature={`type SlotOf<Fields> = ValuesOf<Fields>;
type HashOf<Hash> = { hash: ValueOf<Hash> };`}
        summary={t.slotOfSummary}
      />

      <ApiEntry
        from={FROM}
        id="field-values"
        name="FieldValues"
        signature="type FieldValues<Fields> = ValuesOf<Fields>;"
        summary={t.fieldValuesSummary}
      />

      <ApiEntry
        from={FROM}
        id="any-state"
        name="AnyState"
        signature={`type AnyState =
  | PageState
  | LocalState
  | SessionState
  | CookieState
  | MemoryState;`}
        summary={t.anyStateSummary}
      />
    </DocPage>
  );
}
