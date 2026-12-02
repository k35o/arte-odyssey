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
  return <Pagination currentPage={page} onChange={setPage} totalPages={10} />;
};

const MiddleRender = () => {
  const [page, setPage] = useState(5);
  return <Pagination currentPage={page} onChange={setPage} totalPages={10} />;
};

const LastRender = () => {
  const [page, setPage] = useState(10);
  return <Pagination currentPage={page} onChange={setPage} totalPages={10} />;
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
  render: () => (
    <Pagination currentPage={3} disabled onChange={() => {}} totalPages={10} />
  ),
});

export const OnChange = meta.story({
  args: {
    currentPage: 5,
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

export const Labelled = meta.story({
  args: {
    currentPage: 1,
    label: '検索結果のページ',
    onChange: fn(),
    totalPages: 3,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: '検索結果のページ' }),
    ).toBeInTheDocument();
  },
});
