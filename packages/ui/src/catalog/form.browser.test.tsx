import { Fragment } from 'react';
import { expect, it, vi } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';

import { renderers } from './render';

const ignore = (): void => {};

it.each([
  [
    '必須の欄が空の',
    renderers.TextField({
      props: { name: 'email', label: 'Email', required: true },
      value: '',
      setValue: ignore,
    }),
  ],
  [
    'メールアドレスの欄の値がその形でない',
    renderers.TextField({
      props: { name: 'email', label: 'Email', type: 'email' },
      value: 'abc',
      setValue: ignore,
    }),
  ],
])(
  'Form は、%sとき Enter を押しても、ブラウザの入力チェックを出さない',
  async (_, field) => {
    const screen = await render(
      renderers.Form({
        props: {},
        children: [<Fragment key="email">{field}</Fragment>],
      }),
    );
    const checked = vi.fn();
    const submitted = vi.fn();
    screen.container
      .querySelector('input')
      ?.addEventListener('invalid', checked);
    screen.container
      .querySelector('form')
      ?.addEventListener('submit', submitted);

    await page.getByRole('textbox', { name: 'Email' }).click();
    await userEvent.keyboard('{Enter}');

    expect(submitted).toHaveBeenCalledOnce();
    expect(checked).not.toHaveBeenCalled();
  },
);
