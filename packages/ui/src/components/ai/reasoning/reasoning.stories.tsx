import { expect } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Reasoning } from './reasoning';

const meta = preview.meta({
  title: 'components/ai/reasoning',
  component: Reasoning,
  args: {
    children:
      'ユーザーは会話の器から作りたい。まず MessageList と入力欄を用意し、Markdown は後段で扱う。',
  },
});

export const Collapsed = meta.story({
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText('思考の過程');
    await expect(label.closest('details')).not.toHaveAttribute('open');
    await userEvent.click(label);
    await expect(label.closest('details')).toHaveAttribute('open');
  },
});

export const Open = meta.story({
  args: { defaultOpen: true },
});

export const Streaming = meta.story({
  args: { isStreaming: true, defaultOpen: true },
});
