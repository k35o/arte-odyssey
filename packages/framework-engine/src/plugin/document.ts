import { readFile } from 'node:fs/promises';
import { findPackageJSON } from 'node:module';
import path from 'node:path';

import { dependsOn, exportsOf } from '../generate/write';

/** Where an application defines its colour scheme, from its root. */
export const COLOR_SCHEME_MODULE = 'src/color-scheme.ts';

const COLOR_SCHEME = '@k8ordo/color-scheme';

/**
 * The concerns the framework places for an application, read off its
 * `package.json` and its `src/color-scheme.ts` as the generator reads
 * `src/i18n.ts`: a package installed for another's sake is not one it uses.
 * `colorScheme` is the module's path when it exports `colorScheme`, and
 * `warning` says why one that does not places nothing.
 */
export type DocumentConcerns = {
  readonly colorScheme: string | null;
  readonly warning: string | null;
};

const resolves = (name: string, from: string): boolean => {
  try {
    findPackageJSON(name, from);
    return true;
  } catch {
    return false;
  }
};

const uses = async (root: string, name: string): Promise<boolean> =>
  (await dependsOn(root, name)) &&
  resolves(name, path.join(root, 'package.json'));

// 黙って何も置かないと、useColorScheme が Provider の無いことを言うまで気づけない
const COLOR_SCHEME_UNEXPORTED = `${COLOR_SCHEME_MODULE} does not export \`colorScheme\` by name (\`export *\` and a type-only export do not count), so the framework places no colour-scheme script or provider — export the definition defineColorScheme returns from it as \`colorScheme\``;

export const documentConcernsOf = async (
  root: string,
): Promise<DocumentConcerns> => {
  if (!(await uses(root, COLOR_SCHEME))) {
    return { colorScheme: null, warning: null };
  }
  const module = path.join(root, COLOR_SCHEME_MODULE);
  let source: string;
  try {
    source = await readFile(module, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return { colorScheme: null, warning: null };
    }
    throw error;
  }
  return exportsOf(source, module).has('colorScheme')
    ? { colorScheme: module, warning: null }
    : { colorScheme: null, warning: COLOR_SCHEME_UNEXPORTED };
};

/**
 * `virtual:k8ordo/document` for one environment. The RSC environment only
 * learns whether a script rewrites `<html>`: the provider and the script
 * are client components, rendered by the HTML render and the browser.
 */
export const documentModuleSource = (
  { colorScheme }: DocumentConcerns,
  environment: string,
): string => {
  const rewritesHtml = `export const rewritesHtml = ${String(colorScheme !== null)};`;
  if (environment === 'rsc' || colorScheme === null) {
    return [
      rewritesHtml,
      'export const headElements = () => [];',
      'export const DocumentProviders = null;',
      '',
    ].join('\n');
  }
  return [
    "import { createElement } from 'react';",
    `import { ColorSchemeProvider, ColorSchemeScript } from '${COLOR_SCHEME}';`,
    `import { colorScheme } from ${JSON.stringify(colorScheme)};`,
    '',
    rewritesHtml,
    "export const headElements = (nonce) => [createElement(ColorSchemeScript, { key: 'color-scheme', scheme: colorScheme, nonce })];",
    'export const DocumentProviders = ({ children }) => createElement(ColorSchemeProvider, { scheme: colorScheme }, children);',
    '',
  ].join('\n');
};
