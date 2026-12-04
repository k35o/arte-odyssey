import { Note, Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import {
  DocPage,
  DocSection,
  DocSubsection,
} from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Playground } from '../../../../components/playground';
import { Rich } from '../../../../components/rich';
import { SwitcherDemo } from '../../../../demos/color-scheme/switcher/switcher-demo';
import * as m from '../../../../messages';

const t = m.colorSchemeSwitcher;

const HOOK = `const scheme = useColorScheme();
const [{ preference }, update] = useAppState(colorSchemeState);`;

const TOGGLE = `'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';

export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);
  const next = scheme === 'dark' ? 'light' : 'dark';

  return (
    <button
      onClick={() => {
        update({ preference: next });
      }}
      type="button"
    >
      Switch to {next}
    </button>
  );
}`;

const CHOICE = `'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';

export function SchemeSelect() {
  const scheme = useColorScheme();
  const [{ preference }, update] = useAppState(colorSchemeState);

  return (
    <select
      onChange={(event) => {
        const next = event.currentTarget.value;
        update({
          preference:
            next === 'light' || next === 'dark' ? next : undefined,
        });
      }}
      value={preference ?? 'system'}
    >
      <option value="system">System ({scheme})</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}`;

const DEFAULT = `export const colorScheme = defineColorScheme({
  defaultPreference: 'dark',
});`;

const BOTH = `export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);

  return (
    <button
      onClick={() => {
        update({ preference: scheme === 'dark' ? 'light' : 'dark' });
      }}
      type="button"
    >
      <span className="dark:hidden">Switch to dark</span>
      <span className="hidden dark:inline">Switch to light</span>
    </button>
  );
}`;

const BROWSER = `'use client';

import { colorSchemeState, useColorScheme } from '@k8ordo/color-scheme';
import { useAppState } from '@k8ordo/state';
import { Suspense, use } from 'react';
import { browser } from 'react-dom';

import { MoonIcon, SunIcon } from './icons';

function SchemeIcon() {
  use(browser('the stored preference is in localStorage'));
  const scheme = useColorScheme();
  return scheme === 'dark' ? <MoonIcon /> : <SunIcon />;
}

export function SchemeToggle() {
  const scheme = useColorScheme();
  const [, update] = useAppState(colorSchemeState);

  return (
    <button
      aria-label="Toggle color scheme"
      onClick={() => {
        update({ preference: scheme === 'dark' ? 'light' : 'dark' });
      }}
      type="button"
    >
      <Suspense fallback={<span className="size-5" />}>
        <SchemeIcon />
      </Suspense>
    </button>
  );
}`;

export default function ColorSchemeSwitcherPage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/color-scheme/switcher"
    >
      <DocSection id="hook" title={t.hookTitle}>
        <CodeBlock code={HOOK} lang="tsx" />
        <p>
          <Rich>{t.hookTwo()}</Rich>
        </p>
        <ul>
          {[t.hookScheme, t.hookPreference, t.hookUpdate].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <p>
          <Rich>{t.hookOnlyReads()}</Rich>
        </p>
      </DocSection>

      <DocSection id="toggle" title={t.toggleTitle}>
        <CodeBlock
          callouts={{ 9: t.toggleNextCallout() }}
          code={TOGGLE}
          lang="tsx"
          marks={{ 9: 'highlight' }}
          title="scheme-toggle.tsx"
        />
        <p>
          <Rich>{t.toggleScheme()}</Rich>
        </p>
        <p>
          <Rich>{t.toggleStores()}</Rich>
        </p>
        <p>
          <Rich>{t.toggleHeader()}</Rich>
        </p>
      </DocSection>

      <DocSection id="choice" title={t.choiceTitle}>
        <CodeBlock
          code={CHOICE}
          lang="tsx"
          marks={{ 16: 'highlight', 19: 'highlight', 21: 'highlight' }}
          title="scheme-select.tsx"
        />
        <p>
          <Rich>{t.choicePreference()}</Rich>
        </p>
        <p>
          <Rich>{t.choiceSystem()}</Rich>
        </p>
        <p>
          <Rich>{t.choiceScheme()}</Rich>
        </p>
      </DocSection>

      <DocSection id="default" title={t.defaultTitle}>
        <CodeBlock
          code={DEFAULT}
          lang="ts"
          marks={{ 2: 'highlight' }}
          title="src/color-scheme.ts"
        />
        <p>
          <Rich>{t.defaultProp()}</Rich>
        </p>
        <p>
          <Rich>{t.defaultNotStored()}</Rich>
        </p>
        <p>
          <Rich>{t.defaultSystemLabel()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.defaultCsp()}</Rich>
            <LocaleAnchor path="/:locale/color-scheme/csp">
              {m.colorScheme.navCsp()}
            </LocaleAnchor>
            <Rich>{t.see()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="before-hydration" title={t.beforeTitle}>
        <p>
          <Rich>{t.beforeGuess()}</Rich>
        </p>
        <p>
          <Rich>{t.beforeClass()}</Rich>
        </p>
        <DocSubsection id="both" title={t.bothTitle}>
          <CodeBlock
            code={BOTH}
            lang="tsx"
            marks={{ 12: 'highlight', 13: 'highlight' }}
            title="scheme-toggle.tsx"
          />
          <p>
            <Rich>{t.bothText()}</Rich>
          </p>
          <Note>
            <p>
              <Rich>{t.bothVariant()}</Rich>
              <LocaleAnchor path="/:locale/color-scheme/styling">
                {m.colorScheme.navStyling()}
              </LocaleAnchor>
              <Rich>{t.bothVariantAfter()}</Rich>
            </p>
          </Note>
        </DocSubsection>
        <DocSubsection id="browser" title={t.browserTitle}>
          <CodeBlock
            code={BROWSER}
            lang="tsx"
            marks={{
              11: 'highlight',
              28: 'highlight',
              29: 'highlight',
              30: 'highlight',
            }}
            title="scheme-toggle.tsx"
          />
          <p>
            <Rich>{t.browserText()}</Rich>
          </p>
          <p>
            <Rich>{t.browserFallback()}</Rich>
          </p>
          <Pitfall>
            <p>
              <Rich>{t.browserPitfall()}</Rich>
            </p>
          </Pitfall>
        </DocSubsection>
      </DocSection>

      <Playground
        description={t.demoDescription}
        id="demo"
        steps={t.demoSteps}
        title={t.demoTitle}
      >
        <SwitcherDemo />
      </Playground>
    </DocPage>
  );
}
