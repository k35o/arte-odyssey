import { definePageState, field } from '@k8ordo/state';
import { describe, expect, it } from 'vite-plus/test';
import * as z from 'zod/mini';

import { formFields } from './derive/form-fields';
import { parseForm } from './parse/parse-form';

const listState = definePageState('product-list', {
  url: {
    q: field.string(),
    page: field.integer({ min: 1, default: 1 }),
    inStock: field.boolean(),
  },
  entry: {
    expanded: field.list(field.string()),
  },
});

// state の宣言と同じ値を読むスキーマ。form が state の宣言を読めるまでの間、
// GET フォームはこれで描いて読む
const listSchema = z.object({
  q: z._default(z.string(), ''),
  page: z._default(z.coerce.number().check(z.int(), z.gte(1)), 1),
  inStock: z._default(z.stringbool(), false),
});

/** What a GET form puts in the URL: every entry, as a query string. */
const submitted = (query: string): FormData => {
  const formData = new FormData();
  for (const [key, value] of new URLSearchParams(query)) {
    formData.append(key, value);
  }
  return formData;
};

describe('a GET form beside a @k8ordo/state url declaration', () => {
  it('submits a checked box as the string state writes for true', () => {
    expect(listState.href('', { inStock: true })).toBe(
      `?inStock=${formFields(listSchema).fields.inStock.input.value}`,
    );
  });

  it('reads a submission the way state reads the URL the form wrote', () => {
    // 数値欄は空のまま送ると `page=` になる。どちらも未入力として既定値に落とす
    for (const query of ['q=shoes&page=&inStock=true', 'q=&page=2']) {
      expect(parseForm(listSchema, submitted(query)).data).toStrictEqual(
        listState.parseUrl(new URLSearchParams(query)),
      );
    }
  });
});
