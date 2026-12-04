import { describe, expect, it, vi } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';

import { Popover } from '.';
import { Button } from '../../buttons/button';
import { Dialog } from '../dialog';
import { DropdownMenu } from '../dropdown-menu';
import { Tooltip } from '../tooltip';

import '../../../styles/index.css';

// Escape と外側のクリックで閉じるのはブラウザ（close watcher と light dismiss）
// で、どちらも合成のイベントでは起きない。ストーリーの play では確かめられない
// ので、ここだけ本物の入力で操作する
describe('ブラウザが閉じるポップオーバー', () => {
  it('外側を押すと閉じ、開閉を onChange で知らせる', async () => {
    const onChange = vi.fn();
    await render(
      <>
        <p>外側</p>
        <Popover.Root onChange={onChange}>
          <Popover.Trigger
            renderItem={(props) => <Button {...props}>共有</Button>}
          />
          <Popover.Content label="共有の設定">
            <button type="button">リンクをコピー</button>
          </Popover.Content>
        </Popover.Root>
      </>,
    );
    const panel = page.getByRole('dialog', { name: '共有の設定' });

    await userEvent.click(page.getByRole('button', { name: '共有' }));
    await expect.element(panel).toBeVisible();

    await userEvent.click(page.getByText('外側'));

    await expect.element(panel).not.toBeInTheDocument();
    expect(onChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it('Escape は開いている一番内側の 1 枚だけを閉じ、そのつど起動したボタンへフォーカスを戻す', async () => {
    await render(
      <DropdownMenu.Root>
        <DropdownMenu.Trigger label="操作" />
        <DropdownMenu.Content>
          <DropdownMenu.Item label="編集" onAction={() => {}} />
          <DropdownMenu.SubMenu label="共有">
            <DropdownMenu.Item label="リンクをコピー" onAction={() => {}} />
          </DropdownMenu.SubMenu>
        </DropdownMenu.Content>
      </DropdownMenu.Root>,
    );
    const trigger = page.getByRole('button', { name: '操作' });
    const subTrigger = page.getByRole('menuitem', { name: '共有' });
    const subItem = page.getByRole('menuitem', { name: 'リンクをコピー' });

    trigger.element().focus();
    await userEvent.keyboard('{Enter}');
    await expect
      .element(page.getByRole('menuitem', { name: '編集' }))
      .toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await expect.element(subItem).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect.element(subItem).not.toBeInTheDocument();
    await expect.element(subTrigger).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect.element(subTrigger).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
  });

  it('メニューを閉じると、開いていたサブメニューも閉じる', async () => {
    const onChange = vi.fn();
    await render(
      <DropdownMenu.Root onChange={onChange}>
        <DropdownMenu.Trigger label="操作" />
        <DropdownMenu.Content>
          <DropdownMenu.SubMenu label="共有">
            <DropdownMenu.Item label="リンクをコピー" onAction={() => {}} />
          </DropdownMenu.SubMenu>
        </DropdownMenu.Content>
      </DropdownMenu.Root>,
    );
    const trigger = page.getByRole('button', { name: '操作' });
    const subItem = page.getByRole('menuitem', { name: 'リンクをコピー' });

    await userEvent.click(trigger);
    await userEvent.click(page.getByRole('menuitem', { name: '共有' }));
    await expect.element(subItem).toBeVisible();

    await userEvent.click(trigger);

    await expect.element(subItem).not.toBeInTheDocument();
    await expect
      .element(page.getByRole('menuitem', { name: '共有' }))
      .not.toBeInTheDocument();
    expect(onChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it('Dialog の中で開いたポップオーバーの Escape は、ポップオーバーだけを閉じる', async () => {
    const onDialogChange = vi.fn();
    await render(
      <Dialog defaultOpen label="設定" onChange={onDialogChange}>
        <Popover.Root>
          <Popover.Trigger
            renderItem={(props) => <Button {...props}>共有</Button>}
          />
          <Popover.Content label="共有の設定">
            <button type="button">リンクをコピー</button>
          </Popover.Content>
        </Popover.Root>
      </Dialog>,
    );
    const dialog = page
      .getByRole('dialog', { name: '設定' })
      .element() as HTMLDialogElement;
    const trigger = page.getByRole('button', { name: '共有' });

    await userEvent.click(trigger);
    await expect
      .element(page.getByRole('button', { name: 'リンクをコピー' }))
      .toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect
      .element(page.getByRole('dialog', { name: '共有の設定' }))
      .not.toBeInTheDocument();
    expect(dialog.matches(':modal')).toBe(true);
    expect(onDialogChange).not.toHaveBeenCalled();
    await expect.element(trigger).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => dialog.open).toBe(false);
    expect(onDialogChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('Dialog の中で開いた Tooltip の Escape は、Tooltip だけを閉じる', async () => {
    const onDialogChange = vi.fn();
    await render(
      <Dialog defaultOpen label="設定" onChange={onDialogChange}>
        <p>本文</p>
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger
            renderItem={(props) => (
              <button type="button" {...props}>
                ヘルプ
              </button>
            )}
          />
          <Tooltip.Content>保存すると共有されます</Tooltip.Content>
        </Tooltip.Root>
      </Dialog>,
    );
    const dialog = page
      .getByRole('dialog', { name: '設定' })
      .element() as HTMLDialogElement;
    const tooltip = page.getByRole('tooltip');
    await expect.element(tooltip).toBeInTheDocument();
    // 本物のポインタは前のテストの位置に残る。閉じた Tooltip の跡に起動ボタンが
    // 現れると、hover で開き直す
    await userEvent.hover(page.getByText('本文'));

    await userEvent.keyboard('{Escape}');

    await expect.element(tooltip).not.toBeInTheDocument();
    expect(dialog.matches(':modal')).toBe(true);
    expect(onDialogChange).not.toHaveBeenCalled();
  });
});
