import { expect } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Badge } from './badge';

import styles from './badge.stories.module.css';

const meta = preview.meta({
  title: 'components/data-display/badge',
  component: Badge,
  args: {
    label: 'New',
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('New')).toBeInTheDocument();
  },
});

export const Sizes = meta.story({
  render: () => (
    <div className={styles.sizes}>
      <Badge label="Small" size="sm" />
      <Badge label="Medium" size="md" />
      <Badge label="Large" size="lg" />
    </div>
  ),
});

export const Tones = meta.story({
  render: () => (
    <div className={styles.tones}>
      <Badge label="Neutral" />
      <Badge label="Info" tone="info" />
      <Badge label="Success" tone="success" />
      <Badge label="Warning" tone="warning" />
      <Badge label="Error" tone="error" />
    </div>
  ),
});

export const Outline = meta.story({
  args: {
    label: 'Preview',
    tone: 'info',
    variant: 'outline',
  },
});

// interactive のときは button になり、label がアクセシブル名になる。
export const Interactive = meta.story({
  args: {
    label: 'フィルター',
    interactive: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'フィルター' }),
    ).toBeInTheDocument();
  },
});
