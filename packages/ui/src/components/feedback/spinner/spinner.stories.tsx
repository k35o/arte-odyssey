import preview from '../../../../.storybook/preview';
import { Spinner } from './spinner';

import styles from './spinner.stories.module.css';

const meta = preview.meta({
  title: 'components/feedback/spinner',
  component: Spinner,
});

export const Default = meta.story();

export const Sizes = meta.story({
  render: () => (
    <div className={styles.sizes}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
});
