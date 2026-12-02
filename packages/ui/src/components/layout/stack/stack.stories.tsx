import preview from '../../../../.storybook/preview';
import { Stack } from './stack';

import styles from './stack.stories.module.css';

const meta = preview.meta({
  title: 'components/layout/stack',
  component: Stack,
});

const items = Array.from({ length: 3 }, (_, i) => (
  <div className={styles.item} key={`item-${i}`}>
    {i + 1}
  </div>
));

export const Default = meta.story({
  render: (args) => <Stack {...args}>{items}</Stack>,
});

export const Row = meta.story({
  render: () => <Stack direction="row">{items}</Stack>,
});

export const GapSmall = meta.story({
  render: () => (
    <Stack direction="row" gap="sm">
      {items}
    </Stack>
  ),
});

export const GapLarge = meta.story({
  render: () => (
    <Stack direction="row" gap="xl">
      {items}
    </Stack>
  ),
});

export const AlignCenter = meta.story({
  render: () => (
    <Stack align="center" direction="row">
      <div className={styles.small}>small</div>
      <div className={styles.large}>large</div>
      <div className={styles.small}>small</div>
    </Stack>
  ),
});

export const JustifyBetween = meta.story({
  render: () => (
    <div className={styles.frame}>
      <Stack direction="row" justify="between">
        {items}
      </Stack>
    </div>
  ),
});
