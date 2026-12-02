import preview from '../../../../.storybook/preview';
import { Separator } from './separator';

import styles from './separator.stories.module.css';

const meta = preview.meta({
  title: 'components/layout/separator',
  component: Separator,
  decorators: [
    (Story) => (
      <div className={styles.frame}>
        <Story />
      </div>
    ),
  ],
});

export const Block = meta.story({
  args: {
    orientation: 'horizontal',
  },
});

export const Inline = meta.story({
  args: {
    orientation: 'vertical',
  },
});

export const ColorMute = meta.story({
  args: {
    color: 'mute',
  },
});

export const ColorSubtle = meta.story({
  args: {
    color: 'subtle',
  },
});
