import { ApiEntry } from '../../../../components/api-entry';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

import styles from '../../../../styles/pages/i18n/reference.module.css';

const t = m.i18nReference;
const FROM = '@k8ordo/i18n';
const FROM_NEXT = '@k8ordo/i18n/next';
const FROM_TESTING = '@k8ordo/i18n/testing';

const DEFINE_EXAMPLE = `export const locales = defineLocales({
  locales: {
    ja: { timeZone: 'Asia/Tokyo', dir: 'ltr' },
    en: { timeZone: 'America/New_York', dir: 'ltr' },
  },
  default: 'en',
});`;

const MESSAGE_EXAMPLE = `export const home = message({ ja: 'ホーム', en: 'Home' });

export const greeting = message({
  ja: (name: string) => \`こんにちは、\${name}さん\`,
  en: (name) => \`Hello, \${name}\`,
});`;

const ACCEPT_EXAMPLE = `export default async function NewsPage() {
  await accept();
  const news = await loadNews();
  return <h1>{title()}</h1>;
}`;

const PROVIDER_EXAMPLE = `<html dir={locales.definitions[locale].dir} lang={locale}>
  <body>
    <LocaleProvider>{children}</LocaleProvider>
  </body>
</html>`;

export default function I18nReferencePage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/i18n/reference">
      <ApiEntry
        caveats={t.defineLocalesCaveats}
        from={FROM}
        id="define-locales"
        name="defineLocales"
        params={[
          {
            name: 'options',
            type: 'LocalesOptions<S, D>',
            description: t.defineLocalesOptions,
          },
        ]}
        returns={{
          type: 'Locales<L, D>',
          description: t.defineLocalesReturns,
        }}
        signature={`defineLocales(
  options: LocalesOptions<S, D>,
): Locales<keyof S & string, D>`}
        summary={t.defineLocalesSummary}
      >
        <CodeBlock code={DEFINE_EXAMPLE} lang="ts" title="src/i18n.ts" />
      </ApiEntry>

      <ApiEntry
        caveats={t.localesCaveats}
        fields={[
          { name: 'all', type: 'readonly L[]', description: t.localesAll },
          {
            name: 'definitions',
            type: 'Readonly<Record<L, LocaleSettings>>',
            description: t.localesDefinitions,
          },
          { name: 'default', type: 'D', description: t.localesDefault },
          {
            name: 'is',
            type: '(value: unknown) => value is L',
            description: t.localesIs,
          },
          {
            name: 'negotiate',
            type: '(requested) => L',
            description: t.localesNegotiate,
          },
          {
            name: 'negotiateRequest',
            type: '(request, options?) => L',
            description: t.localesNegotiateRequest,
          },
          {
            name: 'localize',
            type: '(pathname, locale) => string',
            description: t.localesLocalize,
          },
          {
            name: 'delocalize',
            type: '(pathname) => Delocalized<L>',
            description: t.localesDelocalize,
          },
          {
            name: 'params',
            type: 'Field<{ locale: L }, ObjectData>',
            description: t.localesParams,
          },
          {
            name: 'getLocale',
            type: '() => L',
            description: t.localesGetLocale,
          },
          {
            name: 'run',
            type: '(locale, fn) => T',
            description: t.localesRun,
          },
          {
            name: 'dateTimeFormat …',
            type: 'IntlFormats',
            description: t.localesFormats,
          },
        ]}
        from={FROM}
        id="locales"
        name="Locales"
        signature={`type Locales<L extends string, D extends L> =
  IntlFormats & {
    all: readonly L[];
    definitions: Readonly<Record<L, LocaleSettings>>;
    default: D;
    is: (value: unknown) => value is L;
    negotiate: (
      requested: Iterable<string | null | undefined>,
    ) => L;
    negotiateRequest: (
      request: { headers: Headers },
      options?: NegotiateRequestOptions,
    ) => L;
    localize: (pathname: string, locale: L) => string;
    delocalize: (pathname: string) => Delocalized<L>;
    params: Field<{ locale: L }, ObjectData>;
    getLocale: () => L;
    run: <T>(locale: L, fn: () => T) => T;
  };`}
        summary={t.localesSummary}
      />

      <ApiEntry
        caveats={t.intlFormatsCaveats}
        fields={[
          {
            name: 'dateTimeFormat',
            type: '(options?) => Intl.DateTimeFormat',
            description: t.intlFormatsDateTime,
          },
          {
            name: 'numberFormat',
            type: '(options?) => Intl.NumberFormat',
            description: t.intlFormatsNumber,
          },
          {
            name: 'relativeTimeFormat',
            type: '(options?) => Intl.RelativeTimeFormat',
            description: t.intlFormatsRelativeTime,
          },
          {
            name: 'pluralRules',
            type: '(options?) => Intl.PluralRules',
            description: t.intlFormatsPlural,
          },
          {
            name: 'listFormat',
            type: '(options?) => Intl.ListFormat',
            description: t.intlFormatsList,
          },
        ]}
        from={FROM}
        id="intl-formats"
        name="IntlFormats"
        signature={`type IntlFormats = {
  dateTimeFormat: (
    options?: LocaleDateTimeFormatOptions,
  ) => Intl.DateTimeFormat;
  numberFormat: (
    options?: Intl.NumberFormatOptions,
  ) => Intl.NumberFormat;
  relativeTimeFormat: (
    options?: Intl.RelativeTimeFormatOptions,
  ) => Intl.RelativeTimeFormat;
  pluralRules: (
    options?: Intl.PluralRulesOptions,
  ) => Intl.PluralRules;
  listFormat: (options?: Intl.ListFormatOptions) => Intl.ListFormat;
};`}
        summary={t.intlFormatsSummary}
      />

      <ApiEntry
        caveats={t.messageCaveats}
        from={FROM}
        id="message"
        name="message"
        params={[
          {
            name: 'variants',
            type: 'Variants<string> | Variants<(...args: A) => string>',
            description: t.messageVariants,
          },
        ]}
        returns={{ type: 'Message<A>', description: t.messageReturns }}
        signature={`function message(variants: Variants<string>): Message;
function message<A extends readonly unknown[]>(
  variants: Variants<(...args: A) => string>,
): Message<A>;`}
        summary={t.messageSummary}
      >
        <CodeBlock
          code={MESSAGE_EXAMPLE}
          lang="ts"
          title="src/messages/nav.ts"
        />
        <p className={styles.example}>
          <Rich>{t.messageTestingBefore()}</Rich>
          <LocaleAnchor path="/:locale/i18n/testing">
            {m.i18n.navTesting()}
          </LocaleAnchor>
          <Rich>{t.messageTestingAfter()}</Rich>
        </p>
      </ApiEntry>

      <ApiEntry
        caveats={t.messageTypeCaveats}
        from={FROM}
        id="message-type"
        name="Message"
        signature={`type Message<A extends readonly unknown[] = []> = (
  ...args: A
) => string;`}
        summary={t.messageTypeSummary}
      />

      <ApiEntry
        caveats={t.registerCaveats}
        from={FROM}
        id="register"
        name="Register"
        signature={`declare module '@k8ordo/i18n' {
  interface Register {
    locale: LocaleOf<typeof locales>;
  }
}`}
        summary={t.registerSummary}
      />

      <ApiEntry
        from={FROM}
        id="registered-locale"
        name="RegisteredLocale"
        signature={`type RegisteredLocale = Register extends {
  locale: infer L extends string;
}
  ? L
  : string;`}
        summary={t.registeredLocaleSummary}
      />

      <ApiEntry
        caveats={t.variantsCaveats}
        from={FROM}
        id="variants"
        name="Variants"
        signature="type Variants<V> = Readonly<Record<RegisteredLocale, V>>;"
        summary={t.variantsSummary}
      />

      <ApiEntry
        from={FROM}
        id="locale-of"
        name="LocaleOf"
        signature={`type LocaleOf<Ls> =
  Ls extends Locales<infer L, infer _D> ? L : never;`}
        summary={t.localeOfSummary}
      />

      <ApiEntry
        fields={[
          {
            name: 'timeZone',
            type: 'string',
            description: t.localeSettingsTimeZone,
          },
          {
            name: 'dir',
            type: "'ltr' | 'rtl'",
            description: t.localeSettingsDir,
          },
        ]}
        from={FROM}
        id="locale-settings"
        name="LocaleSettings"
        signature={`type LocaleSettings = {
  timeZone: string;
  dir: 'ltr' | 'rtl';
};`}
        summary={t.localeSettingsSummary}
      />

      <ApiEntry
        fields={[
          { name: 'locales', type: 'S', description: t.localesOptionsLocales },
          { name: 'default', type: 'D', description: t.localesOptionsDefault },
        ]}
        from={FROM}
        id="locales-options"
        name="LocalesOptions"
        signature={`type LocalesOptions<
  S extends Readonly<Record<string, LocaleSettings>>,
  D extends keyof S & string,
> = { locales: S; default?: D };`}
        summary={t.localesOptionsSummary}
      />

      <ApiEntry
        fields={[
          {
            name: 'chosen',
            type: 'string | null | undefined',
            description: t.negotiateOptionsChosen,
          },
        ]}
        from={FROM}
        id="negotiate-request-options"
        name="NegotiateRequestOptions"
        signature={`type NegotiateRequestOptions = {
  chosen?: string | null | undefined;
};`}
        summary={t.negotiateOptionsSummary}
      />

      <ApiEntry
        fields={[
          {
            name: 'locale',
            type: 'L | null',
            description: t.delocalizedLocale,
          },
          {
            name: 'pathname',
            type: 'string',
            description: t.delocalizedPathname,
          },
        ]}
        from={FROM}
        id="delocalized"
        name="Delocalized"
        signature={`type Delocalized<L extends string> = {
  locale: L | null;
  pathname: string;
};`}
        summary={t.delocalizedSummary}
      />

      <ApiEntry
        caveats={t.dateTimeOptionsCaveats}
        from={FROM}
        id="locale-date-time-format-options"
        name="LocaleDateTimeFormatOptions"
        signature={`type LocaleDateTimeFormatOptions = Intl.DateTimeFormatOptions & {
  timeZone?: never;
};`}
        summary={t.dateTimeOptionsSummary}
      />

      <ApiEntry
        caveats={t.acceptCaveats}
        from={FROM_NEXT}
        id="accept"
        name="accept"
        signature="accept(): Promise<void>"
        summary={t.acceptSummary}
      >
        <CodeBlock
          code={ACCEPT_EXAMPLE}
          lang="tsx"
          title="src/app/[locale]/news/page.tsx"
        />
      </ApiEntry>

      <ApiEntry
        caveats={t.localeProviderCaveats}
        from={FROM_NEXT}
        id="locale-provider"
        name="LocaleProvider"
        signature="function LocaleProvider(props: { children: ReactNode }): Promise<ReactNode>"
        summary={t.localeProviderSummary}
      >
        <CodeBlock
          code={PROVIDER_EXAMPLE}
          lang="tsx"
          title="src/app/[locale]/layout.tsx"
        />
      </ApiEntry>

      <ApiEntry
        from={FROM_TESTING}
        id="reset-locales"
        name="resetLocales"
        signature="resetLocales(): void"
        summary={t.resetLocalesSummary}
      />
    </DocPage>
  );
}
