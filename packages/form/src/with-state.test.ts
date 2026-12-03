import { definePageState, field } from '@k8ordo/state';
import { describe, expect, it } from 'vite-plus/test';

import { formFields } from './derive/form-fields';
import { parseForm } from './parse/parse-form';
import { defineForm } from './rules/define-form';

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

const searchForm = defineForm({ fields: listState.url });

/** What a GET form puts in the URL: every entry, as a query string. */
const submitted = (query: string): FormData => {
  const formData = new FormData();
  for (const [key, value] of new URLSearchParams(query)) {
    formData.append(key, value);
  }
  return formData;
};

describe('a GET form over a @k8ordo/state url declaration', () => {
  it('derives a form from the url declaration, a boolean included', () => {
    const { fields } = formFields(searchForm);

    expect(fields.inStock.input).toStrictEqual({
      name: 'inStock',
      type: 'checkbox',
      value: 'true',
    });
    expect(fields.page.input).toStrictEqual({
      name: 'page',
      type: 'number',
      min: 1,
      step: 1,
    });
  });

  it('submits a checked box as the string state writes for true', () => {
    expect(listState.href('', { inStock: true })).toBe(
      `?inStock=${formFields(searchForm).fields.inStock.input.value}`,
    );
  });

  it('reads a submission the way state reads the URL the form wrote', () => {
    // 数値欄は空のまま送ると `page=` になる。どちらも未入力として既定値に落とす
    for (const query of ['q=shoes&page=&inStock=true', 'q=&page=2']) {
      expect(parseForm(searchForm, submitted(query)).data).toStrictEqual(
        listState.parseUrl(new URLSearchParams(query)),
      );
    }
  });
});
