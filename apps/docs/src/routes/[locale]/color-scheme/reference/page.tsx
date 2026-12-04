import { ApiEntry } from '../../../../components/api-entry';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

import styles from '../../../../styles/pages/color-scheme/reference.module.css';

const t = m.colorSchemeReference;
const FROM = '@k8ordo/color-scheme';

const DEFINE_EXAMPLE = `export const colorScheme = defineColorScheme({
  defaultPreference: 'system',
  themeColor: { light: '#ffffff', dark: '#18181b' },
});`;

const LAYOUT_EXAMPLE = `export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript scheme={colorScheme} />
      </head>
      <body>
        <ColorSchemeProvider scheme={colorScheme}>
          {children}
        </ColorSchemeProvider>
      </body>
    </html>
  );
}`;

const HOOK_EXAMPLE = `const [{ scheme }, update] = useColorScheme();

<button
  onClick={() => {
    update({ preference: scheme === 'dark' ? 'light' : 'dark' });
  }}
  type="button"
>
  Toggle
</button>`;

const HASH_EXAMPLE = `framework({
  mode: 'static',
  site: 'https://example.com',
  csp: {
    'script-src': ["'self'", await colorSchemeScriptHash(colorScheme)],
  },
});`;

export default function ColorSchemeReferencePage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/color-scheme/reference"
    >
      <ApiEntry
        caveats={t.defineCaveats}
        from={FROM}
        id="define-color-scheme"
        name="defineColorScheme"
        params={[
          {
            name: 'options.defaultPreference',
            type: "ColorSchemePreference = 'system'",
            description: t.defineDefault,
          },
          {
            name: 'options.themeColor',
            type: '{ light: string; dark: string } | undefined',
            description: t.defineThemeColor,
          },
        ]}
        returns={{
          type: 'ColorSchemeDefinition',
          description: t.defineReturns,
        }}
        signature={`defineColorScheme(options?: {
  defaultPreference?: ColorSchemePreference;
  themeColor?: { light: string; dark: string };
}): ColorSchemeDefinition`}
        summary={t.defineSummary}
      >
        <CodeBlock
          code={DEFINE_EXAMPLE}
          lang="ts"
          title="src/color-scheme.ts"
        />
      </ApiEntry>

      <ApiEntry
        caveats={t.scriptCaveats}
        from={FROM}
        id="color-scheme-script"
        name="ColorSchemeScript"
        params={[
          {
            name: 'scheme',
            type: 'ColorSchemeDefinition',
            description: t.scriptScheme,
          },
          {
            name: 'nonce',
            type: 'string | undefined',
            description: t.scriptNonce,
          },
        ]}
        signature="ColorSchemeScript(props: ColorSchemeScriptProps): ReactNode"
        summary={t.scriptSummary}
      >
        <CodeBlock
          code={LAYOUT_EXAMPLE}
          lang="tsx"
          marks={{ 9: 'highlight' }}
          title="layout.tsx"
        />
      </ApiEntry>

      <ApiEntry
        caveats={t.providerCaveats}
        from={FROM}
        id="color-scheme-provider"
        name="ColorSchemeProvider"
        params={[
          {
            name: 'scheme',
            type: 'ColorSchemeDefinition',
            description: t.providerScheme,
          },
          {
            name: 'children',
            type: 'ReactNode',
            description: t.providerChildren,
          },
        ]}
        signature="ColorSchemeProvider(props: ColorSchemeProviderProps): ReactNode"
        summary={t.providerSummary}
      >
        <CodeBlock
          code={LAYOUT_EXAMPLE}
          lang="tsx"
          marks={{ 7: 'highlight', 12: 'highlight' }}
          title="layout.tsx"
        />
      </ApiEntry>

      <ApiEntry
        caveats={t.hookCaveats}
        from={FROM}
        id="use-color-scheme"
        fields={[
          { name: 'scheme', type: 'ColorScheme', description: t.hookScheme },
          {
            name: 'preference',
            type: 'ColorScheme | undefined',
            description: t.hookPreference,
          },
          {
            name: 'update',
            type: 'ColorSchemeUpdate',
            description: t.hookUpdate,
          },
        ]}
        name="useColorScheme"
        returns={{
          type: 'readonly [ColorSchemeValues, ColorSchemeUpdate]',
          description: t.hookReturns,
        }}
        signature={`useColorScheme(): readonly [
  ColorSchemeValues,
  ColorSchemeUpdate,
]`}
        summary={t.hookSummary}
      >
        <CodeBlock code={HOOK_EXAMPLE} lang="tsx" title="scheme-toggle.tsx" />
        <p className={styles.example}>
          <Rich>{t.hookExampleBefore()}</Rich>
          <LocaleAnchor path="/:locale/color-scheme/switcher">
            {m.colorScheme.navSwitcher()}
          </LocaleAnchor>
          <Rich>{t.hookExampleAfter()}</Rich>
        </p>
      </ApiEntry>

      <ApiEntry
        caveats={t.hashCaveats}
        from={FROM}
        id="color-scheme-script-hash"
        name="colorSchemeScriptHash"
        params={[
          {
            name: 'scheme',
            type: 'ColorSchemeDefinition',
            description: t.hashScheme,
          },
        ]}
        returns={{ type: 'Promise<string>', description: t.hashReturns }}
        signature={`colorSchemeScriptHash(
  scheme: ColorSchemeDefinition,
): Promise<string>`}
        summary={t.hashSummary}
      >
        <CodeBlock code={HASH_EXAMPLE} lang="ts" title="vite.config.ts" />
        <p className={styles.example}>
          <Rich>{t.hashExampleBefore()}</Rich>
          <LocaleAnchor path="/:locale/color-scheme/csp">
            {m.colorScheme.navCsp()}
          </LocaleAnchor>
          <Rich>{t.hashExampleAfter()}</Rich>
        </p>
      </ApiEntry>

      <ApiEntry
        caveats={t.resetCaveats}
        from={`${FROM}/testing`}
        id="reset-color-scheme"
        name="resetColorScheme"
        signature="resetColorScheme(): void"
        summary={t.resetSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme"
        name="ColorScheme"
        signature="type ColorScheme = 'light' | 'dark';"
        summary={t.colorSchemeSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-preference"
        name="ColorSchemePreference"
        signature="type ColorSchemePreference = ColorScheme | 'system';"
        summary={t.preferenceSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-values"
        name="ColorSchemeValues"
        signature={`type ColorSchemeValues = {
  readonly scheme: ColorScheme;
  readonly preference: ColorScheme | undefined;
};`}
        summary={t.valuesSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-update"
        name="ColorSchemeUpdate"
        signature={`type ColorSchemeUpdate = (
  patch:
    | { readonly preference?: ColorScheme | undefined }
    | ((current: {
        preference: ColorScheme | undefined;
      }) => { preference?: ColorScheme | undefined }),
) => UpdateHandle;`}
        summary={t.updateSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-definition"
        name="ColorSchemeDefinition"
        signature={`type ColorSchemeDefinition = {
  readonly kind: 'color-scheme';
  readonly defaultPreference: ColorSchemePreference;
  readonly themeColor?: {
    readonly light: string;
    readonly dark: string;
  };
};`}
        summary={t.definitionSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-provider-props"
        name="ColorSchemeProviderProps"
        signature={`type ColorSchemeProviderProps = {
  readonly scheme: ColorSchemeDefinition;
  readonly children: ReactNode;
};`}
        summary={t.providerPropsSummary}
      />

      <ApiEntry
        from={FROM}
        id="color-scheme-script-props"
        name="ColorSchemeScriptProps"
        signature={`type ColorSchemeScriptProps = {
  readonly scheme: ColorSchemeDefinition;
  readonly nonce?: string;
};`}
        summary={t.scriptPropsSummary}
      />
    </DocPage>
  );
}
