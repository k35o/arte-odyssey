import { useState } from 'react';
import { expect, fn } from 'storybook/test';

import preview from '../../../../.storybook/preview';
import { Pagination } from './pagination';

const meta = preview.meta({
  title: 'components/navigation/pagination',
  component: Pagination,
});

const DefaultRender = () => {
  const [page, setPage] = useState(1);
  return <Pagination onChange={setPage} totalPages={10} value={page} />;
};

const MiddleRender = () => {
  const [page, setPage] = useState(5);
  return <Pagination onChange={setPage} totalPages={10} value={page} />;
};

const LastRender = () => {
  const [page, setPage] = useState(10);
  return <Pagination onChange={setPage} totalPages={10} value={page} />;
};

export const Default = meta.story({
  render: () => <DefaultRender />,
  play: async ({ canvas, userEvent }) => {
    const counter = canvas.getByRole('paragraph');
    await expect(counter).toHaveTextContent('1/10');
    await expect(counter).not.toHaveAttribute('aria-current');
    await userEvent.click(canvas.getByRole('button', { name: '次へ' }));
    await expect(counter).toHaveTextContent('2/10');
  },
});

export const Middle = meta.story({
  render: () => <MiddleRender />,
});

export const Last = meta.story({
  render: () => <LastRender />,
});

export const Disabled = meta.story({
  render: () => <Pagination defaultValue={3} disabled totalPages={10} />,
});

export const OnChange = meta.story({
  args: {
    value: 5,
    totalPages: 10,
    onChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '次へ' }));
    await expect(args.onChange).toHaveBeenCalledWith(6);
    await userEvent.click(canvas.getByRole('button', { name: '前へ' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(4);
  },
});

// value を渡さなければ自分でページを持ち、動いた先を onChange で知らせる
export const Uncontrolled = meta.story({
  args: {
    defaultValue: 3,
    totalPages: 10,
    onChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const counter = canvas.getByRole('paragraph');
    await expect(counter).toHaveTextContent('3/10');
    await userEvent.click(canvas.getByRole('button', { name: '次へ' }));
    await expect(counter).toHaveTextContent('4/10');
    await expect(args.onChange).toHaveBeenCalledWith(4);
  },
});

export const Labelled = meta.story({
  args: {
    label: '検索結果のページ',
    totalPages: 3,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: '検索結果のページ' }),
    ).toBeInTheDocument();
  },
});
