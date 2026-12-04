import { href } from '@k8ordo/framework';

// ページと殻の両方に置く。href は [locale] に今のロケールを補う。殻もビルドの
// 時点で、paths.ts が返したロケールを知っている
export function PostLinks() {
  return (
    <nav data-testid="post-links">
      <a href={href('/:locale/posts/:id', { id: 1 })}>post 1</a>{' '}
      <a href={href('/:locale/posts/:id', { id: 3 })}>post 3</a>{' '}
      <a href={href('/:locale/posts/:id', { id: 999 })}>post 999</a>{' '}
      <a href={href('/:locale/posts/first')}>first post (old address)</a>
    </nav>
  );
}
