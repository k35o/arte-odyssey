import preview from '../../../../.storybook/preview';
import { Skeleton } from './skeleton';

const meta = preview.meta({
  title: 'components/feedback/skeleton',
  component: Skeleton,
});

export const Default = meta.story();

export const Circle = meta.story({
  args: {
    shape: 'circle',
  },
});
