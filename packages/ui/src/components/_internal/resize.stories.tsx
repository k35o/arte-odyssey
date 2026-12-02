import { useState } from 'react';
import type { ComponentProps, FC } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { afterRenderingUpdate } from '../../../.storybook/rendering';
import { Resize } from './resize';

// component に Resize を渡すと、どのストーリーも args に children を求められる。
// ストーリーは Resize を包んだ部品を描き、args では onChange だけを渡す
const meta = preview
  .type<{ args: Pick<ComponentProps<typeof Resize>, 'onChange'> }>()
  .meta({
    title: 'internal/resize',
    tags: ['!dev', '!autodocs'],
    // 自分では何も描かないので、スクリーンショットで確かめられることが無い
    parameters: { chromatic: { disableSnapshot: true }, vrt: { skip: true } },
  });

const Growable: FC<{ onChange: () => void }> = ({ onChange }) => {
  const [isWide, setIsWide] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button
        onClick={() => {
          setIsWide(true);
        }}
        type="button"
      >
        広げる
      </button>
      <Resize onChange={onChange}>
        <div style={{ height: 40, width: isWide ? 320 : 160 }}>対象</div>
      </Resize>
    </div>
  );
};

export const Default = meta.story({
  args: { onChange: fn() },
  render: ({ onChange }) => <Growable onChange={onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    // ResizeObserver は観測を始めた時点で 1 回通知する。CI の WebKit では、
    // ファイルの最初のストーリーでこの通知が届くまで 1 秒を超えたことがある
    await waitFor(
      () => {
        expect(args.onChange).toHaveBeenCalledTimes(1);
      },
      { timeout: 5000 },
    );
    await afterRenderingUpdate();
    await expect(args.onChange).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByRole('button', { name: '広げる' }));
    await waitFor(() => {
      expect(args.onChange).toHaveBeenCalledTimes(2);
    });
  },
});

const Added: FC<{ onChange: () => void }> = ({ onChange }) => {
  const [isShown, setIsShown] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button
        onClick={() => {
          setIsShown(true);
        }}
        type="button"
      >
        表示する
      </button>
      <Resize onChange={onChange}>
        {isShown ? <div style={{ height: 40, width: 160 }}>対象</div> : null}
      </Resize>
    </div>
  );
};

// 後からマウントされた子も、張り直しなしで観測される。
export const AddedLater = meta.story({
  args: { onChange: fn() },
  render: ({ onChange }) => <Added onChange={onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    await afterRenderingUpdate();
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: '表示する' }));
    await waitFor(() => {
      expect(args.onChange).toHaveBeenCalledTimes(1);
    });
  },
});
