import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, onTestFinished } from 'vite-plus/test';
import { page, userEvent } from 'vitest/browser';

import { Accordion } from '.';

import '../../../styles/index.css';

const drawWithoutScript = (node: ReactNode) => {
  const container = document.createElement('div');
  container.innerHTML = renderToString(node);
  document.body.append(container);
  onTestFinished(() => {
    container.remove();
  });
};

describe('JavaScript が動く前の Accordion', () => {
  it('見出しを押すとパネルが開き、もう一度押すと閉じる', async () => {
    drawWithoutScript(
      <Accordion.Root>
        <Accordion.Item>
          <Accordion.Button level="h3">配送について</Accordion.Button>
          <Accordion.Panel>3 日以内に発送します。</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );
    const heading = page.getByRole('heading', {
      level: 3,
      name: '配送について',
    });
    const panel = page.getByText('3 日以内に発送します。');

    await expect.element(panel).not.toBeVisible();
    await userEvent.click(heading);
    await expect.element(panel).toBeVisible();
    await userEvent.click(heading);
    await expect.element(panel).not.toBeVisible();
  });

  it('defaultOpen の項目は開いて描かれ、押すと閉じる', async () => {
    drawWithoutScript(
      <Accordion.Root>
        <Accordion.Item defaultOpen>
          <Accordion.Button level="h3">返品について</Accordion.Button>
          <Accordion.Panel>到着から 7 日まで受け付けます。</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );
    const panel = page.getByText('到着から 7 日まで受け付けます。');

    await expect.element(panel).toBeVisible();
    await userEvent.click(page.getByRole('heading', { name: '返品について' }));
    await expect.element(panel).not.toBeVisible();
  });

  it('キーボードでも開く', async () => {
    drawWithoutScript(
      <Accordion.Root>
        <Accordion.Item>
          <Accordion.Button level="h3">支払いについて</Accordion.Button>
          <Accordion.Panel>カードと振込が使えます。</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );
    const panel = page.getByText('カードと振込が使えます。');

    await userEvent.keyboard('{Tab}');
    await userEvent.keyboard('{Enter}');
    await expect.element(panel).toBeVisible();
    await userEvent.keyboard(' ');
    await expect.element(panel).not.toBeVisible();
  });
});
