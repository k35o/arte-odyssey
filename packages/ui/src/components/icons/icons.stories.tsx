import type { FC } from 'react';
import { expect } from 'storybook/test';

import * as icons from '.';
import type { IconRenderProps } from '.';
import preview from '../../../.storybook/preview';

import styles from './icons.stories.module.css';

const meta = preview.type<{ args: FC }>().meta({
  title: 'components/icons',
});

const { AlertIcon, BaseIcon, ChevronIcon, ...shapes } = icons;

const isDecorative = async (canvasElement: HTMLElement) => {
  const svgs = [...canvasElement.querySelectorAll('svg')];
  await expect(svgs.length).toBeGreaterThan(0);
  await Promise.all(
    svgs.flatMap((svg) => [
      expect(svg).toHaveAttribute('aria-hidden', 'true'),
      expect(svg).not.toHaveAttribute('focusable'),
    ]),
  );
};

export const Gallery = meta.story({
  render: () => (
    <ul className={styles.gallery}>
      {Object.entries(shapes).map(([name, Icon]) => (
        <li className={styles.item} key={name}>
          <span className={styles.sizes}>
            <Icon size="sm" />
            <Icon />
          </span>
          <span className={styles.name}>{name}</span>
        </li>
      ))}
    </ul>
  ),
  play: ({ canvasElement }) => isDecorative(canvasElement),
});

export const Sizes = meta.story({
  render: () => (
    <div className={styles.row}>
      <shapes.CheckIcon size="xs" />
      <shapes.CheckIcon size="sm" />
      <shapes.CheckIcon size="md" />
      <shapes.CheckIcon size="lg" />
      <shapes.CheckIcon size="xl" />
      <shapes.CheckIcon size="2xl" />
      <shapes.CheckIcon size="3xl" />
    </div>
  ),
  play: ({ canvasElement }) => isDecorative(canvasElement),
});

export const Chevron = meta.story({
  render: () => (
    <div className={styles.row}>
      <ChevronIcon direction="up" />
      <ChevronIcon direction="down" />
      <ChevronIcon direction="left" />
      <ChevronIcon direction="right" />
    </div>
  ),
  play: ({ canvasElement }) => isDecorative(canvasElement),
});

export const Alert = meta.story({
  render: () => (
    <div className={styles.row}>
      <AlertIcon status="success" />
      <AlertIcon status="info" />
      <AlertIcon status="warning" />
      <AlertIcon status="error" />
    </div>
  ),
  play: ({ canvasElement }) => isDecorative(canvasElement),
});

const Dot: FC<IconRenderProps> = (props) => (
  <svg {...props} viewBox="0 0 16 16">
    <circle cx="8" cy="8" fill="currentColor" r="4" />
  </svg>
);

export const OwnIcon = meta.story({
  render: () => (
    <div className={styles.row}>
      <BaseIcon renderItem={(props) => <Dot {...props} />} size="sm" />
      <BaseIcon renderItem={(props) => <Dot {...props} />} size="lg" />
    </div>
  ),
  play: ({ canvasElement }) => isDecorative(canvasElement),
});
