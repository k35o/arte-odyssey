import { AsyncLocalStorage, AsyncResource } from 'node:async_hooks';

import { acceptLocale } from '@k8ordo/contracts';
import { read } from '@k8ordo/field';
import type { FieldData, ObjectData } from '@k8ordo/field';
import type { Match } from '@k8ordo/router';

export type ParsedParams = {
  readonly params: Readonly<Record<string, unknown>>;
  /** Runs `fn` in the async context reading the params left behind. */
  readonly enter: <T>(fn: () => T) => T;
};

const kindOf = (value: unknown): string => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'an array';
  return typeof value === 'object' ? 'an object' : `a ${typeof value}`;
};

// param は文字（rest param はその並び）なので、フォームの入力欄の種類と、訪問者に
// 見せる文言は持てない
const unheld = (declared: FieldData): string | null => {
  const kind = declared['~kind'];
  if (kind === 'file' || kind === 'password') {
    return `is a ${kind}, which only a form's control is`;
  }
  if ('messages' in declared && declared.messages !== undefined) {
    return 'has messages — a refused param is a 404, which shows no words of its own';
  }
  return kind === 'list' ? unheld(declared.item) : null;
};

// 生成した表の型検査は route ファイルの export を見るが、型エラーのままでも
// dev は動くので、ここで読む前に確かめる
const declarationOf = (schema: unknown): ObjectData => {
  if (
    typeof schema === 'object' &&
    schema !== null &&
    '~kind' in schema &&
    schema['~kind'] === 'object'
  ) {
    const declaration = schema as ObjectData;
    for (const [name, declared] of Object.entries(declaration.fields)) {
      const problem = unheld(declared);
      if (problem !== null) {
        throw new TypeError(`paramsSchema: param "${name}" ${problem}`);
      }
    }
    return declaration;
  }
  throw new TypeError(
    `paramsSchema: a route file exports ${kindOf(schema)} as paramsSchema, which takes field.object({ … }) from '@k8ordo/field'`,
  );
};

/**
 * Reads the params (a string each, a rest param its segments) through the
 * `paramsSchema` declarations along a matched stack — outer layouts first,
 * the page last. Each reads the strings the pathname carried, and what it
 * read replaces them, so of two that declare one param the later one's
 * value stands. `null` means some declaration refused, which is the
 * pattern not answering this pathname at all.
 *
 * A param named `locale` that the application's locale set has becomes the
 * locale of the render, through the async context — so the stack is read in
 * a context of its own. A refusal discards what was accepted before it, and
 * an acceptance hands it on only through `enter`, never to the caller: the
 * static build calls the handler for every page from one context.
 */
export const parseParams = (
  schemas: readonly unknown[],
  raw: Match['params'],
): ParsedParams | null =>
  new AsyncResource('k8ordo.params').runInAsyncScope(() => {
    const current: Record<string, unknown> = { ...raw };
    for (const schema of schemas) {
      const { value, issues } = read(declarationOf(schema), raw);
      if (issues.length > 0) return null;
      // 宣言は自分の名前の params だけを読むので、宣言の無い params は文字のまま残る
      const declared = value as Readonly<Record<string, unknown>>;
      Object.assign(current, declared);
      acceptLocale(declared);
    }
    return { params: current, enter: AsyncLocalStorage.snapshot() };
  });

/**
 * The layouts' declarations above a not-found, read over the catch-all's
 * params for the locale they accept — never to refuse it: a catch-all
 * answers what nothing else did, whatever its params hold. When every
 * declaration accepts, the not-found renders in the context they left, so a
 * 404 under `/en/…` is in the locale the URL names; when one refuses
 * (`/fr/…`), in none. The params stay the strings the pathname carried
 * either way, which is what a not-found's type says.
 */
export const parseCatchAllParams = (
  schemas: readonly unknown[],
  raw: Match['params'],
): ParsedParams => ({
  params: raw,
  enter: parseParams(schemas, raw)?.enter ?? ((fn) => fn()),
});
