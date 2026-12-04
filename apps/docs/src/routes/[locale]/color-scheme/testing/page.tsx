import { Note } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.colorSchemeTesting;

const RESET = `import { resetColorScheme } from '@k8ordo/color-scheme/testing';
import { beforeEach } from 'vitest';

beforeEach(() => {
  resetColorScheme();
});`;

const RENDER = `import {
  ColorSchemeProvider,
  defineColorScheme,
  useColorScheme,
} from '@k8ordo/color-scheme';
import type { ReactNode } from 'react';
import { expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <ColorSchemeProvider scheme={defineColorScheme()}>
    {children}
  </ColorSchemeProvider>
);

it('starts with nothing chosen', async () => {
  const { result } = await renderHook(() => useColorScheme(), {
    wrapper,
  });
  const [{ scheme, preference }] = result.current;

  expect(preference).toBeUndefined();
  expect(scheme).toBe('light');
});`;

const CHANGE = `it('stores a choice, and stores none for system', async () => {
  const { result } = await renderHook(() => useColorScheme(), {
    wrapper,
  });
  const [, update] = result.current;

  update({ preference: 'dark' });
  await vi.waitFor(() => {
    expect(result.current[0].scheme).toBe('dark');
  });
  expect(
    document.documentElement.classList.contains('dark'),
  ).toBe(true);
  expect(localStorage.getItem('k8ordo-state:color-scheme')).toBe(
    '{"preference":"dark"}',
  );

  update({ preference: undefined });
  await vi.waitFor(() => {
    expect(result.current[0].preference).toBeUndefined();
  });
  expect(
    localStorage.getItem('k8ordo-state:color-scheme'),
  ).toBe('{}');
});`;

const SYSTEM_DARK = `import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      provider: playwright({
        contextOptions: { colorScheme: 'dark' },
      }),
      instances: [{ browser: 'chromium' }],
    },
  },
});`;

export default function ColorSchemeTestingPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/color-scheme/testing">
      <DocSection id="reset" title={t.resetTitle}>
        <CodeBlock
          callouts={{ 5: t.resetCallout() }}
          code={RESET}
          lang="ts"
          title="color-scheme.test.tsx"
        />
        <p>
          <Rich>{t.resetWhy()}</Rich>
        </p>
        <Note>
          <p>
            <Rich>{t.resetUnmount()}</Rich>
          </p>
        </Note>
      </DocSection>

      <DocSection id="render" title={t.renderTitle}>
        <CodeBlock
          code={RENDER}
          lang="tsx"
          marks={{ 11: 'highlight', 17: 'highlight' }}
          title="color-scheme.test.tsx"
        />
        <p>
          <Rich>{t.renderWrapper()}</Rich>
        </p>
        <p>
          <Rich>{t.renderChoice()}</Rich>
        </p>
      </DocSection>

      <DocSection id="change" title={t.changeTitle}>
        <CodeBlock
          code={CHANGE}
          lang="tsx"
          marks={{ 7: 'highlight', 18: 'highlight' }}
          title="color-scheme.test.tsx"
        />
        <p>
          <Rich>{t.changeWait()}</Rich>
        </p>
        <p>
          <Rich>{t.changeCheck()}</Rich>
        </p>
        <p>
          <Rich>{t.changeSystemBefore()}</Rich>
          <LocaleAnchor path="/:locale/color-scheme/storage">
            {m.colorScheme.navStorage()}
          </LocaleAnchor>
          <Rich>{t.changeSystemAfter()}</Rich>
        </p>
      </DocSection>

      <DocSection id="system" title={t.systemTitle}>
        <CodeBlock
          code={SYSTEM_DARK}
          lang="ts"
          marks={{ 9: 'highlight' }}
          title="vite.config.ts"
        />
        <p>
          <Rich>{t.systemResolve()}</Rich>
        </p>
        <p>
          <Rich>{t.systemScope()}</Rich>
        </p>
      </DocSection>

      <DocSection id="script" title={t.scriptTitle}>
        <p>
          <Rich>{t.scriptNotRun()}</Rich>
        </p>
        <p>
          <Rich>{t.scriptConsole()}</Rich>
        </p>
        <p>
          <Rich>{t.scriptClass()}</Rich>
        </p>
      </DocSection>
    </DocPage>
  );
}
