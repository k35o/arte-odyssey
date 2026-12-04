import { describe, expect, it } from 'vite-plus/test';
import { render } from 'vitest-browser-react';

import { useDocumentEvent, useWindowEvent } from './events';

describe('useWindowEvent', () => {
  it('calls the latest render’s handler with each event, and nothing after unmount', async () => {
    const calls: string[] = [];
    const Keys = ({ label }: { readonly label: string }) => {
      useWindowEvent('keydown', (event) => {
        calls.push(`${label}:${event.key}`);
      });
      return null;
    };
    const screen = await render(<Keys label="first" />);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    await screen.rerender(<Keys label="second" />);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'b' }));
    await screen.unmount();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'c' }));

    expect(calls).toStrictEqual(['first:a', 'second:b']);
  });
});

describe('useDocumentEvent', () => {
  it('calls the latest render’s handler with each event, and nothing after unmount', async () => {
    const calls: string[] = [];
    const Visibility = ({ label }: { readonly label: string }) => {
      useDocumentEvent('visibilitychange', () => {
        calls.push(label);
      });
      return null;
    };
    const screen = await render(<Visibility label="first" />);

    document.dispatchEvent(new Event('visibilitychange'));
    await screen.rerender(<Visibility label="second" />);
    document.dispatchEvent(new Event('visibilitychange'));
    await screen.unmount();
    document.dispatchEvent(new Event('visibilitychange'));

    expect(calls).toStrictEqual(['first', 'second']);
  });
});
