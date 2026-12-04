import { Component } from 'react';
import type { ReactNode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { onTestFinished } from 'vite-plus/test';

type BoundaryState = { readonly error: unknown };

export class Boundary extends Component<
  { readonly children: ReactNode },
  BoundaryState
> {
  override state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): BoundaryState {
    return { error };
  }

  override render(): ReactNode {
    const { error } = this.state;
    if (error === null) return this.props.children;
    return (
      <p role="alert">{error instanceof Error ? error.message : 'unknown'}</p>
    );
  }
}

export const serverThenHydrate = (
  ui: ReactNode,
): {
  readonly html: string;
  readonly container: HTMLElement;
  readonly recoverableErrors: unknown[];
} => {
  const html = renderToString(ui);
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  const recoverableErrors: unknown[] = [];
  const root = hydrateRoot(container, ui, {
    onRecoverableError: (error) => {
      recoverableErrors.push(error);
    },
  });
  onTestFinished(() => {
    root.unmount();
    container.remove();
  });
  return { html, container, recoverableErrors };
};
