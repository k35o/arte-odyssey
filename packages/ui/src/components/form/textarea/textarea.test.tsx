import { describe, expect, it } from 'vite-plus/test';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';

import { Button } from '../../buttons/button';
import { Popover } from '../../overlays/popover';
import { Textarea } from './textarea';

import '../../../styles/index.css';

// Popover を閉じる Escape はブラウザの close watcher が受けるので、ストーリーの
// play の合成のキーでは閉じない。ここだけ本物のキーで押す
describe('Popover の中の Textarea', () => {
  it('キー入力を止めないので、Escape で Popover が閉じる', async () => {
    await render(
      <Popover.Root>
        <Popover.Trigger
          renderItem={(props) => <Button {...props}>メモ</Button>}
        />
        <Popover.Content label="メモ">
          <Textarea aria-label="本文" />
        </Popover.Content>
      </Popover.Root>,
    );
    const field = page.getByRole('textbox', { name: '本文' });

    await userEvent.click(page.getByRole('button', { name: 'メモ' }));
    await expect.element(field).toHaveFocus();

    await userEvent.keyboard('{Escape}');

    await expect.element(field).not.toBeInTheDocument();
  });
});
