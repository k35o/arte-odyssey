import { Activity, useState } from 'react';
import type { ReactNode } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Button } from '../../buttons/button';
import { Drawer } from './drawer';

import styles from './drawer.stories.module.css';

const meta = preview.meta({
  title: 'components/overlays/drawer',
  component: Drawer,
});

// title が <dialog> のアクセシブル名になり、modal dialog の中に
// region ランドマークを生やさない。
export const Default = meta.story({
  play: async ({ canvas }) => {
    const dialog = await waitFor(() => {
      const el = canvas.getByRole('dialog', { name: 'メニュー' });
      if (getComputedStyle(el).opacity !== '1') {
        throw new Error('waiting for animation');
      }
      return el;
    });
    await expect(dialog).toBeInstanceOf(HTMLDialogElement);
    await expect(canvas.queryAllByRole('region')).toHaveLength(0);
    await expect(canvas.getAllByRole('dialog')).toHaveLength(1);
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'メニュー' }),
    ).toBeInTheDocument();
    await expect(dialog).toHaveAccessibleDescription('');
  },
  args: {
    isOpen: true,
    onChange: fn(),
    title: 'メニュー',
    children: (
      <nav className={styles.nav}>
        <a className={styles.link} href="/">
          ホーム
        </a>
        <a className={styles.link} href="/about">
          このサイトについて
        </a>
        <a className={styles.link} href="/blog">
          ブログ
        </a>
        <a className={styles.link} href="/contact">
          お問い合わせ
        </a>
      </nav>
    ),
  },
});

export const Left = meta.story({
  play: async ({ canvas }) => {
    const dialog = await waitFor(() => {
      const el = canvas.getByRole('dialog', { name: 'メニュー' });
      if (getComputedStyle(el).opacity !== '1') {
        throw new Error('waiting for animation');
      }
      return el;
    });
    const rect = dialog.getBoundingClientRect();
    await expect(rect.left).toBe(0);
    await expect(rect.right).toBeLessThan(document.documentElement.clientWidth);
  },
  args: {
    isOpen: true,
    onChange: fn(),
    side: 'left',
    title: 'メニュー',
    children: (
      <nav className={styles.nav}>
        <a className={styles.link} href="/">
          ホーム
        </a>
      </nav>
    ),
  },
});

export const Description = meta.story({
  args: {
    defaultOpen: true,
    title: 'フィルター',
    description: '一覧に出す項目を選びます。',
    children: <p>中身</p>,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('dialog', { name: 'フィルター' }),
    ).toHaveAccessibleDescription('一覧に出す項目を選びます。');
  },
});

// 見出しを描かないときは label が名前になる。閉じるボタンも無く、Escape と
// 枠外で閉じる
export const Labelled = meta.story({
  args: {
    defaultOpen: true,
    label: 'メニュー',
    children: (
      <nav className={styles.nav}>
        <a className={styles.link} href="/">
          ホーム
        </a>
      </nav>
    ),
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('dialog', { name: 'メニュー' }),
    ).toBeInTheDocument();
    await expect(canvas.queryByRole('heading')).not.toBeInTheDocument();
    await expect(
      canvas.queryByRole('button', { name: '閉じる' }),
    ).not.toBeInTheDocument();
  },
});

export const Uncontrolled = meta.story({
  play: async ({ canvas }) => {
    await waitFor(() => {
      const dialog = canvas.getByRole('dialog');
      if (getComputedStyle(dialog).opacity !== '1') {
        throw new Error('waiting for animation');
      }
    });
  },
  args: {
    defaultOpen: true,
    title: 'メニュー',
    children: (
      <nav className={styles.nav}>
        <a className={styles.link} href="/">
          ホーム
        </a>
        <a className={styles.link} href="/about">
          このサイトについて
        </a>
      </nav>
    ),
  },
});

// 閉じるのは <dialog> 自身（枠外）を押したときだけ。中身のクリックでは閉じず、
// document まで届く
export const ClickInside = meta.story({
  args: {
    defaultOpen: true,
    onChange: fn(),
    title: 'メニュー',
    children: <p>中身</p>,
  },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: 'メニュー' });
    const onDocumentClick = fn();
    canvasElement.ownerDocument.addEventListener('click', onDocumentClick);

    await userEvent.click(canvas.getByText('中身'));

    canvasElement.ownerDocument.removeEventListener('click', onDocumentClick);
    await expect(onDocumentClick).toHaveBeenCalledOnce();
    await expect(dialog).toHaveAttribute('open');

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));

    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(false);
  },
});

export const WithTrigger = meta.story({
  args: {
    title: 'フィルター',
    children: <p>一覧に出す項目を選びます。</p>,
    onChange: fn(),
    renderTrigger: (trigger) => <Button {...trigger}>フィルターを開く</Button>,
  },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'フィルターを開く' });

    await userEvent.click(trigger);
    const dialog = canvas.getByRole('dialog', { name: 'フィルター' });
    await expect(dialog).toHaveAttribute('open');
    await expect(dialog.matches(':modal')).toBe(true);
    await waitFor(() => {
      expect(args.onChange).toHaveBeenCalledWith(true);
    });

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));
    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledTimes(2);
    await expect(args.onChange).toHaveBeenLastCalledWith(false);
    await expect(trigger).toHaveFocus();
  },
});

// メニューの開閉を state で持ち、中身は開いている間だけ描く。Drawer は閉じても
// 置いたままにし、枠ごと <Activity> で隠れるページの中にある
const MenuFrameRender = ({
  onChange,
  title,
}: {
  onChange: (isOpen: boolean) => void;
  title: ReactNode;
}) => {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setHidden(false);
        }}
      >
        枠に戻る
      </Button>
      <Activity mode={hidden ? 'hidden' : 'visible'}>
        <Button
          onClick={() => {
            setMenuOpen(true);
          }}
        >
          メニュー
        </Button>
        <Drawer
          isOpen={menuOpen}
          onChange={(next) => {
            onChange(next);
            setMenuOpen(next);
          }}
          side="left"
          title={title}
        >
          {menuOpen ? (
            <Button
              onClick={() => {
                setHidden(true);
              }}
            >
              別のページへ移る
            </Button>
          ) : null}
        </Drawer>
      </Activity>
    </>
  );
};

export const MenuClosed = meta.story({
  args: { onChange: fn(), title: 'サイト' },
  render: ({ onChange, title }) => (
    <MenuFrameRender onChange={onChange ?? (() => undefined)} title={title} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = canvas.getByRole('button', { name: 'メニュー' });
    await userEvent.click(menu);
    const dialog = canvas.getByRole('dialog', { name: 'サイト' });
    await waitFor(() => {
      expect(dialog.matches(':modal')).toBe(true);
    });

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));

    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(false);
    await expect(menu).toHaveFocus();
    await expect(dialog).toBeInTheDocument();
    await expect(
      canvas.queryByRole('button', { name: '別のページへ移る' }),
    ).not.toBeInTheDocument();
  },
});

// 開いたまま枠ごと隠れると top layer から降り、戻ると state どおりに開き直す。
// 隠れたことは閉じる操作ではないので onChange を呼ばない
export const MenuHiddenWithFrame = meta.story({
  args: { onChange: fn(), title: 'サイト' },
  render: ({ onChange, title }) => (
    <MenuFrameRender onChange={onChange ?? (() => undefined)} title={title} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'メニュー' }));
    const dialog = canvas.getByRole('dialog', { name: 'サイト' });
    await waitFor(() => {
      expect(dialog.matches(':modal')).toBe(true);
    });
    const closed = new Promise((resolve) => {
      dialog.addEventListener('close', resolve, { once: true });
    });

    await userEvent.click(
      canvas.getByRole('button', { name: '別のページへ移る' }),
    );
    await closed;

    await expect(dialog).not.toHaveAttribute('open');
    await expect(document.querySelector(':modal')).toBeNull();
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: '枠に戻る' }));

    await waitFor(() => {
      expect(dialog.matches(':modal')).toBe(true);
    });
    await expect(
      canvas.getByRole('button', { name: '別のページへ移る' }),
    ).toBeVisible();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});
