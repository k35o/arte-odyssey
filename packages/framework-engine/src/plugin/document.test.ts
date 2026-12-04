import { mkdtemp, rm, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vite-plus/test';

import { documentConcernsOf, documentModuleSource } from './document';

const roots: string[] = [];

afterEach(async () => {
  for (const root of roots.splice(0)) {
    await rm(root, { recursive: true, force: true });
  }
});

const app = async (
  dependencies: Readonly<Record<string, string>>,
  colorScheme?: string,
  installed: readonly string[] = [],
): Promise<string> => {
  const root = await mkdtemp(path.join(tmpdir(), 'k8ordo-document-'));
  roots.push(root);
  await writeFile(
    path.join(root, 'package.json'),
    JSON.stringify({ dependencies }),
  );
  for (const name of installed) {
    const dir = path.join(root, 'node_modules', name);
    await mkdir(dir, { recursive: true });
    await writeFile(
      path.join(dir, 'package.json'),
      JSON.stringify({ name, type: 'module', exports: './index.js' }),
    );
    await writeFile(path.join(dir, 'index.js'), '');
  }
  if (colorScheme !== undefined) {
    await mkdir(path.join(root, 'src'));
    await writeFile(path.join(root, 'src/color-scheme.ts'), colorScheme);
  }
  return root;
};

describe('documentConcernsOf', () => {
  it('places nothing for an application that lists neither package', async () => {
    const root = await app({}, 'export const colorScheme = {};');
    expect(await documentConcernsOf(root)).toStrictEqual({
      colorScheme: null,
      toasts: false,
      warning: null,
    });
  });

  it('places nothing for a package the application lists but cannot resolve', async () => {
    const root = await app(
      { '@k8ordo/color-scheme': '^5.0.0', '@k8ordo/ui': '^5.0.0' },
      'export const colorScheme = {};',
    );
    expect(await documentConcernsOf(root)).toStrictEqual({
      colorScheme: null,
      toasts: false,
      warning: null,
    });
  });
});

describe('documentConcernsOf, with the packages installed', () => {
  const listed = { '@k8ordo/color-scheme': '^5.0.0', '@k8ordo/ui': '^5.0.0' };
  const installed = ['@k8ordo/color-scheme', '@k8ordo/ui'];

  it('places the colour scheme src/color-scheme.ts exports, and the toasts', async () => {
    const root = await app(
      listed,
      'export const colorScheme = defineColorScheme();',
      installed,
    );
    expect(await documentConcernsOf(root)).toStrictEqual({
      colorScheme: path.join(root, 'src/color-scheme.ts'),
      toasts: true,
      warning: null,
    });
  });

  it('places no colour scheme, and says why, when src/color-scheme.ts does not export colorScheme by name', async () => {
    const root = await app(
      listed,
      'export const scheme = defineColorScheme();\nexport type colorScheme = string;',
      installed,
    );
    const concerns = await documentConcernsOf(root);
    expect(concerns.colorScheme).toBeNull();
    expect(concerns.toasts).toBe(true);
    expect(concerns.warning).toMatch(
      /^src\/color-scheme\.ts does not export `colorScheme` by name/,
    );
  });

  it('places no colour scheme, and says nothing, for an application without src/color-scheme.ts', async () => {
    const root = await app(listed, undefined, installed);
    expect(await documentConcernsOf(root)).toStrictEqual({
      colorScheme: null,
      toasts: true,
      warning: null,
    });
  });
});

describe('documentModuleSource', () => {
  const both = {
    colorScheme: '/app/src/color-scheme.ts',
    toasts: true,
    warning: null,
  };

  it('tells the RSC environment only that <html> is rewritten, importing no client component', () => {
    const source = documentModuleSource(both, 'rsc');
    expect(source).toContain('export const rewritesHtml = true;');
    expect(source).not.toContain('import');
  });

  it('places the colour scheme’s script and provider around the toasts’, from the definition src/color-scheme.ts exports', () => {
    const source = documentModuleSource(both, 'ssr');
    expect(source).toContain(
      'import { colorScheme } from "/app/src/color-scheme.ts";',
    );
    expect(source).toContain(
      "export const headElements = (nonce) => [createElement(ColorSchemeScript, { key: 'color-scheme', scheme: colorScheme, nonce })];",
    );
    expect(source).toContain(
      'export const DocumentProviders = ({ children }) => createElement(ColorSchemeProvider, { scheme: colorScheme }, createElement(ToastProvider, null, children));',
    );
  });

  it('places the toasts alone, rewriting nothing, for an application without a colour scheme', () => {
    const source = documentModuleSource(
      { colorScheme: null, toasts: true, warning: null },
      'client',
    );
    expect(source).toContain('export const rewritesHtml = false;');
    expect(source).toContain('export const headElements = () => [];');
    expect(source).toContain(
      'export const DocumentProviders = ({ children }) => createElement(ToastProvider, null, children);',
    );
    expect(source).not.toContain('@k8ordo/color-scheme');
  });

  it('places no provider for an application that uses neither package', () => {
    const source = documentModuleSource(
      { colorScheme: null, toasts: false, warning: null },
      'client',
    );
    expect(source).toContain('export const DocumentProviders = null;');
    expect(source).not.toContain('import');
  });
});
