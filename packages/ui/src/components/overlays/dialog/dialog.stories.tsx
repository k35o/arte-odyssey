import { Activity, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Button } from '../../buttons/button';
import { Dialog } from './dialog';

const meta = preview.meta({
  title: 'components/overlays/dialog',
  component: Dialog,
  parameters: {
    a11y: {
      options: {
        rules: {
          // モーダルのフェードイン中は axe が低コントラストとして検出するため無効化
          'color-contrast': { enabled: false },
        },
      },
    },
  },
});

const waitForOpened = async (dialog: HTMLElement) => {
  await waitFor(() => {
    expect(dialog).toHaveAttribute('open');
    if (getComputedStyle(dialog).opacity !== '1') {
      throw new Error('waiting for animation');
    }
  });
};

export const Default = meta.story({
  args: {
    defaultOpen: true,
    title: '確認',
    children: <p>この操作を実行してもよろしいですか？</p>,
  },
  play: async ({ canvas }) => {
    const dialog = await waitFor(() =>
      canvas.getByRole('dialog', { name: '確認' }),
    );
    await expect(dialog).toBeInstanceOf(HTMLDialogElement);
    await expect(canvas.getAllByRole('dialog')).toHaveLength(1);
    await expect(
      canvas.getByRole('heading', { level: 2, name: '確認' }),
    ).toBeInTheDocument();
    await expect(dialog).toHaveAccessibleDescription('');
  },
});

export const Description = meta.story({
  args: {
    defaultOpen: true,
    title: 'ファイルを削除',
    description: '削除したファイルは元に戻せません。',
    children: <Button>削除する</Button>,
  },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'ファイルを削除' });
    await expect(dialog).toHaveAccessibleDescription(
      '削除したファイルは元に戻せません。',
    );
  },
});

export const Labelled = meta.story({
  args: {
    defaultOpen: true,
    label: 'お知らせ',
    children: <p>Dialog 自身に付けた名前が使われます</p>,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('dialog', { name: 'お知らせ' }),
    ).toBeInTheDocument();
    await expect(canvas.queryByRole('heading')).not.toBeInTheDocument();
  },
});

export const AlertDialog = meta.story({
  args: {
    defaultOpen: true,
    role: 'alertdialog',
    title: '削除の確認',
    description: 'この項目を削除します。元に戻せません。',
    children: <Button>削除する</Button>,
  },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('alertdialog', { name: '削除の確認' });
    await expect(dialog).toBeInstanceOf(HTMLDialogElement);
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
  },
});

export const FocusRingOnDialog = meta.story({
  args: {
    defaultOpen: true,
    label: 'お知らせ',
    children: <p>フォーカスできるものが無いダイアログ</p>,
  },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'お知らせ' });
    await waitFor(() => {
      expect(dialog).toHaveFocus();
    });

    const style = getComputedStyle(dialog);
    await expect(style.outlineStyle).toBe('auto');
    await expect(style.outlineOffset).toBe('0px');
  },
});

export const BottomSide = meta.story({
  args: {
    defaultOpen: true,
    side: 'bottom',
    title: 'ボトムシート',
    children: <p>下から出るダイアログ</p>,
  },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'ボトムシート' });
    await waitFor(() => {
      const rect = dialog.getBoundingClientRect();
      expect(rect.bottom).toBe(document.documentElement.clientHeight);
      expect(rect.top).toBeGreaterThan(0);
    });
  },
});

export const CloseButton = meta.story({
  args: {
    defaultOpen: true,
    title: '確認',
    onChange: fn(),
    children: <p>閉じるボタンで閉じるダイアログ</p>,
  },
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: '確認' });
    await waitForOpened(dialog);

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));

    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(false);
  },
});

// Storybook の userEvent のキーは合成で Escape の既定の動作が起きないので、
// 枠外（<dialog> 自身）を押して閉じる
export const UncontrolledCloses = meta.story({
  args: {
    defaultOpen: true,
    label: 'お知らせ',
    children: <p>枠外を押すと閉じるダイアログ</p>,
    onChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: 'お知らせ' });

    await userEvent.click(dialog);

    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(false);
  },
});

const ExternalRefControlRender = ({
  onChange,
  title,
}: {
  onChange: (isOpen: boolean) => void;
  title: ReactNode;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button
        onClick={() => {
          ref.current?.showModal();
        }}
      >
        開く
      </Button>
      <Dialog onChange={onChange} ref={ref} title={title}>
        <p>ref.current.showModal() から開かれました</p>
      </Dialog>
    </>
  );
};

// 非制御のダイアログは、ref の showModal() で開いたことも onChange で知らせる
export const ExternalRefControl = meta.story({
  args: { onChange: fn(), title: '外部ref制御' },
  render: ({ onChange, title }) => (
    <ExternalRefControlRender
      onChange={onChange ?? (() => undefined)}
      title={title}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '開く' }));
    const dialog = await canvas.findByRole('dialog', { name: '外部ref制御' });
    await waitForOpened(dialog);
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(true);

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));

    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledTimes(2);
    await expect(args.onChange).toHaveBeenLastCalledWith(false);
  },
});

const ControlledRender = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [notified, setNotified] = useState<boolean[]>([]);
  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true);
        }}
      >
        開く
      </Button>
      <p>{isOpen ? '開いています' : '閉じています'}</p>
      <p>{`onChange: ${notified.join(', ')}`}</p>
      <Dialog
        isOpen={isOpen}
        label="制御されたダイアログ"
        onChange={(next) => {
          setNotified((list) => [...list, next]);
          setIsOpen(next);
        }}
      >
        <Button
          onClick={() => {
            setIsOpen(false);
          }}
        >
          state で閉じる
        </Button>
      </Dialog>
    </>
  );
};

export const Controlled = meta.story({
  render: () => <ControlledRender />,
  play: async ({ canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: '制御されたダイアログ' });
    await waitForOpened(dialog);

    await userEvent.click(
      canvas.getByRole('button', { name: 'state で閉じる' }),
    );

    await canvas.findByText('閉じています');
    await expect(dialog).not.toHaveAttribute('open');

    await userEvent.click(canvas.getByRole('button', { name: '開く' }));
    await canvas.findByText('開いています');
    await waitForOpened(dialog);

    await userEvent.click(dialog);

    await canvas.findByText('閉じています');
    await expect(dialog).not.toHaveAttribute('open');
    // isOpen を変えたときは知らせず、枠外を押して閉じたときだけ知らせる
    await expect(canvas.getByText('onChange: false')).toBeInTheDocument();
  },
});

// ブラウザで閉じても、isOpen を変えない親のもとでは知らせたあと開き直す
export const ControlledFollowsIsOpen = meta.story({
  args: {
    isOpen: true,
    title: '閉じられないダイアログ',
    onChange: fn(),
    children: <p>親が isOpen を変えない</p>,
  },
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', {
      name: '閉じられないダイアログ',
    });
    await waitForOpened(dialog);

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));

    await expect(args.onChange).toHaveBeenCalledWith(false);
    await waitFor(() => {
      expect(dialog.matches(':modal')).toBe(true);
    });
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
});

export const KeepsChildrenWhileClosed = meta.story({
  args: {
    defaultOpen: false,
    title: '閉じたダイアログ',
    children: <p>閉じている間も残る本文</p>,
  },
  play: async ({ canvasElement }) => {
    const dialog = canvasElement.querySelector('dialog');
    await expect(dialog).not.toHaveAttribute('open');
    await expect(dialog).toHaveTextContent('閉じている間も残る本文');
  },
});

const HiddenByActivityRender = ({
  onChange,
  title,
}: {
  onChange: (isOpen: boolean) => void;
  title: ReactNode;
}) => {
  const [hidden, setHidden] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setHidden(false);
        }}
      >
        表示する
      </Button>
      <Activity mode={hidden ? 'hidden' : 'visible'}>
        <Dialog defaultOpen onChange={onChange} title={title}>
          <Button
            onClick={() => {
              setHidden(true);
            }}
          >
            隠す
          </Button>
        </Dialog>
      </Activity>
    </>
  );
};

export const HiddenByActivity = meta.story({
  args: { onChange: fn(), title: '隠れるダイアログ' },
  render: ({ onChange, title }) => (
    <HiddenByActivityRender
      onChange={onChange ?? (() => undefined)}
      title={title}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: '隠れるダイアログ' });
    await waitForOpened(dialog);
    const closed = new Promise((resolve) => {
      dialog.addEventListener('close', resolve, { once: true });
    });

    await userEvent.click(canvas.getByRole('button', { name: '隠す' }));
    await closed;

    await expect(dialog).not.toHaveAttribute('open');
    await expect(document.querySelector(':modal')).toBeNull();
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: '表示する' }));

    await waitForOpened(dialog);
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});

export const WithTrigger = meta.story({
  args: {
    title: '確認',
    children: <p>この操作を実行してもよろしいですか？</p>,
    onChange: fn(),
    renderTrigger: (trigger) => <Button {...trigger}>確認を開く</Button>,
  },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: '確認を開く' });
    await expect(trigger).toHaveAttribute('command', 'show-modal');

    await userEvent.click(trigger);
    const dialog = canvas.getByRole('dialog', { name: '確認' });
    await waitForOpened(dialog);
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange).toHaveBeenCalledWith(true);
    await expect(dialog).toHaveAttribute(
      'id',
      trigger.getAttribute('commandfor'),
    );

    await userEvent.click(canvas.getByRole('button', { name: '閉じる' }));
    await expect(dialog).not.toHaveAttribute('open');
    await expect(args.onChange).toHaveBeenCalledTimes(2);
    await expect(args.onChange).toHaveBeenLastCalledWith(false);
    await expect(trigger).toHaveFocus();
  },
});
