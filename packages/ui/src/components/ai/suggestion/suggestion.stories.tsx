import { expect, fn } from 'storybook/test';

import { Suggestion } from '.';
import preview from '../../../../.storybook/preview';

const meta = preview
  .type<{ args: { onAction: (value: string) => void } }>()
  .meta({
    title: 'components/ai/suggestion',
    args: {
      onAction: fn(),
    },
    render: ({ onAction }) => (
      <Suggestion.List>
        <Suggestion.Item onAction={onAction} value="使い方を教えて">
          使い方を教えて
        </Suggestion.Item>
        <Suggestion.Item onAction={onAction} value="サンプルを見せて">
          サンプルを見せて
        </Suggestion.Item>
        <Suggestion.Item onAction={onAction} value="料金は？">
          料金は？
        </Suggestion.Item>
      </Suggestion.List>
    ),
  });

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: '使い方を教えて' }),
    );
    await expect(args.onAction).toHaveBeenCalledWith('使い方を教えて');
  },
});
