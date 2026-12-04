import { describe, expect, it, vi } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';

import { ContextMenu } from '.';

import '../../../styles/index.css';

const FileArea = ({ onChange }: { onChange?: (isOpen: boolean) => void }) => (
  <>
    <p>外側</p>
    <ContextMenu.Root onChange={onChange}>
      <ContextMenu.Trigger
        renderItem={(props) => (
          <div {...props} style={{ width: '20rem', height: '10rem' }}>
            ここで右クリック
          </div>
        )}
      />
      <ContextMenu.Content>
        <ContextMenu.Item label="コピー" onAction={() => {}} />
        <ContextMenu.SubMenu label="並び替え">
          <ContextMenu.Item label="名前順" onAction={() => {}} />
        </ContextMenu.SubMenu>
      </ContextMenu.Content>
    </ContextMenu.Root>
  </>
);

// macOS と Linux では contextmenu が右ボタンを押したときに届き、離したときの
// pointerup は popover の light dismiss に掛かる。サブメニューの Escape は
// ブラウザの close watcher が受ける。どれも合成のイベントでは起きないので、
// 本物の入力で確かめる
describe('ContextMenu', () => {
  it('右ボタンを離しても開いたままで、外側を押すと閉じる', async () => {
    const onChange = vi.fn();
    await render(<FileArea onChange={onChange} />);
    const copy = page.getByRole('menuitem', { name: 'コピー' });

    await userEvent.click(page.getByText('ここで右クリック'), {
      button: 'right',
    });
    await expect.element(copy).toHaveFocus();

    await userEvent.click(page.getByText('外側'));

    await expect.element(copy).not.toBeInTheDocument();
    expect(onChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it('サブメニューを開いているときの Escape は、サブメニューだけを閉じる', async () => {
    await render(<FileArea />);
    const subTrigger = page.getByRole('menuitem', { name: '並び替え' });
    const subItem = page.getByRole('menuitem', { name: '名前順' });

    await userEvent.click(page.getByText('ここで右クリック'), {
      button: 'right',
    });
    await expect
      .element(page.getByRole('menuitem', { name: 'コピー' }))
      .toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await expect.element(subItem).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect.element(subItem).not.toBeInTheDocument();
    await expect.element(subTrigger).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect.element(subTrigger).not.toBeInTheDocument();
  });
});
