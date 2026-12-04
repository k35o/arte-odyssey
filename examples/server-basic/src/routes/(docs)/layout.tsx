import type { LayoutProps } from '@k8ordo/framework';

// route group: URL には出ないが、この区画だけのレイアウトを持てる
export default function DocsLayout({ children }: LayoutProps<'/'>) {
  return (
    <section data-testid="docs-shell">
      <p>docs</p>
      {children}
    </section>
  );
}
