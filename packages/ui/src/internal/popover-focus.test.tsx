import { useRef } from 'react';
import type { FC } from 'react';
import { describe, expect, it } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { usePopoverFocus } from './popover-focus';

const Popup: FC<{
  withFocusable?: boolean;
  withAutofocus?: boolean;
  enabled?: boolean;
}> = ({ withFocusable = true, withAutofocus = false, enabled = true }) => {
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  usePopoverFocus(popoverRef, triggerRef, enabled);

  return (
    <>
      <button popoverTarget="popup" ref={triggerRef} type="button">
        トリガー
      </button>
      <div id="popup" popover="manual" ref={popoverRef}>
        {withFocusable ? (
          <button type="button">ポップアップ内ボタン</button>
        ) : (
          <p>フォーカス可能な要素なし</p>
        )}
        {withAutofocus ? (
          <button data-autofocus tabIndex={-1} type="button">
            名指しされたボタン
          </button>
        ) : null}
      </div>
      <button type="button">外側のボタン</button>
      <button popoverTarget="popup" popoverTargetAction="hide" type="button">
        外から閉じる
      </button>
    </>
  );
};

const activeElement = () => document.activeElement;
const isOpen = () => document.querySelector('#popup')?.matches(':popover-open');

describe('usePopoverFocus', () => {
  it('開いたときポップアップ内の先頭のフォーカス可能要素へフォーカスを移す', async () => {
    const screen = await render(<Popup />);

    await userEvent.click(screen.getByRole('button', { name: 'トリガー' }));

    const inner = screen
      .getByRole('button', { name: 'ポップアップ内ボタン' })
      .element();
    await expect.poll(activeElement).toBe(inner);
  });

  it('data-autofocus の要素があれば、先頭の要素より優先してフォーカスを移す', async () => {
    const screen = await render(<Popup withAutofocus />);

    await userEvent.click(screen.getByRole('button', { name: 'トリガー' }));

    const named = screen
      .getByRole('button', { name: '名指しされたボタン' })
      .element();
    await expect.poll(activeElement).toBe(named);
  });

  it('フォーカス可能な要素が無いときはコンテナ自体へフォーカスを移す', async () => {
    const screen = await render(<Popup withFocusable={false} />);

    await userEvent.click(screen.getByRole('button', { name: 'トリガー' }));

    const container = screen
      .getByText('フォーカス可能な要素なし')
      .element().parentElement;
    await expect.poll(activeElement).toBe(container);
  });

  it('内側にフォーカスがある状態で閉じるとトリガーへ返す', async () => {
    const screen = await render(<Popup />);
    const trigger = screen.getByRole('button', { name: 'トリガー' }).element();

    await userEvent.click(trigger);
    const inner = screen
      .getByRole('button', { name: 'ポップアップ内ボタン' })
      .element();
    await expect.poll(activeElement).toBe(inner);

    // element.click() はフォーカスを移さないので、内側にフォーカスを
    // 残したままトリガー以外の経路で閉じられる
    (
      screen
        .getByRole('button', { name: '外から閉じる' })
        .element() as HTMLElement
    ).click();

    await expect.poll(activeElement).toBe(trigger);
  });

  it('外側を意図的にフォーカスしてから閉じてもフォーカスを奪い返さない', async () => {
    const screen = await render(<Popup />);

    await userEvent.click(screen.getByRole('button', { name: 'トリガー' }));
    const inner = screen
      .getByRole('button', { name: 'ポップアップ内ボタン' })
      .element();
    await expect.poll(activeElement).toBe(inner);

    // クリックで移さないのは、macOS の WebKit がクリックではボタンにフォーカスを
    // 移さず、フォーカスを失ったまま閉じる別のケースになるため
    const closer = screen
      .getByRole('button', { name: '外から閉じる' })
      .element() as HTMLElement;
    closer.focus();
    await userEvent.keyboard('{Enter}');

    await expect.poll(isOpen).toBe(false);
    await expect.poll(activeElement).toBe(closer);
  });

  it('enabled が false なら、開いてもフォーカスを動かさない', async () => {
    const screen = await render(<Popup enabled={false} />);
    const trigger = screen
      .getByRole('button', { name: 'トリガー' })
      .element() as HTMLElement;

    // クリックで移さない理由は、ひとつ上のテストと同じ
    trigger.focus();
    await userEvent.keyboard('{Enter}');

    await expect.poll(isOpen).toBe(true);
    await expect.poll(activeElement).toBe(trigger);
  });
});
