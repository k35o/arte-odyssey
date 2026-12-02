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
    const trigger = canvas.getByRole('button', { name: '思考の過程' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  },
});

export const Open = meta.story({
  args: { defaultOpen: true },
});

export const Streaming = meta.story({
  args: { isStreaming: true, defaultOpen: true },
});
