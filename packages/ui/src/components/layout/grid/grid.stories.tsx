import preview from '../../../../.storybook/preview';
import { Grid } from './grid';

import styles from './grid.stories.module.css';

const meta = preview.meta({
  title: 'components/layout/grid',
  component: Grid,
});

const items = Array.from({ length: 8 }, (_, i) => (
  <div className={styles.item} key={`item-${i}`}>
    {i + 1}
  </div>
));

export const Default = meta.story({
  render: (args) => <Grid {...args}>{items}</Grid>,
});

export const FixedCols = meta.story({
  render: () => <Grid cols={3}>{items}</Grid>,
});

export const AutoFill = meta.story({
  render: () => (
    <Grid cols="auto-fill" minItemSize={32}>
      {items}
    </Grid>
  ),
});

export const AutoFit = meta.story({
  render: () => (
    <Grid cols="auto-fit" minItemSize={32}>
      {items}
    </Grid>
  ),
});

export const GapSmall = meta.story({
  render: () => (
    <Grid cols={4} gap="sm">
      {items}
    </Grid>
  ),
});

export const GapLarge = meta.story({
  render: () => (
    <Grid cols={4} gap="xl">
      {items}
    </Grid>
  ),
});
