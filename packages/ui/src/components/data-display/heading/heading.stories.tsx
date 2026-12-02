import { expect } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Heading } from './heading';

import styles from './heading.stories.module.css';

const meta = preview.meta({
  title: 'components/data-display/heading',
  component: Heading,
});

export const H1 = meta.story({
  args: {
    level: 'h1',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const H2 = meta.story({
  args: {
    level: 'h2',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const H3 = meta.story({
  args: {
    level: 'h3',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const H4 = meta.story({
  args: {
    level: 'h4',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const H5 = meta.story({
  args: {
    level: 'h5',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const H6 = meta.story({
  args: {
    level: 'h6',
  },
  render: (args) => <Heading {...args}>k8o</Heading>,
});

export const LineClamp = meta.story({
  args: {
    level: 'h1',
    lineClamp: 2,
  },
  render: (args) => (
    <div className={styles.frame}>
      <Heading {...args}>
        k8oの見出しはとても長くなることがあるため、行数を制限して折り返しを2行までに抑えられることを確認する。
      </Heading>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(
      getComputedStyle(
        canvas.getByRole('heading', { level: 1 }),
      ).getPropertyValue('-webkit-line-clamp'),
    ).toBe('2');
  },
});
