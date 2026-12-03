import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vite-plus/test';

import { usePathname } from './location';
import { Outlet } from './outlet';
import { useParams, useRoute } from './router';

// @k8ordo/framework は <Router> を置かないので、そこで import されたフックは
// 必ずここで落ちる。エラー文が代わりの読み方を言わないと、型検査もビルドも
// 通ったあとで理由がわからない
describe('outside a <Router>', () => {
  it.each([
    ['useRoute', () => useRoute()],
    ['useParams', () => useParams('/posts/:id')],
  ])('%s says how a framework page reads its params instead', (name, hook) => {
    const Reader = () => {
      hook();
      return null;
    };
    expect(() => renderToString(createElement(Reader))).toThrow(
      `${name}: no matched <Router> above it — under @k8ordo/framework a page receives params as a prop, and useMatch reads them below it`,
    );
  });

  it('Outlet says a framework layout renders children instead', () => {
    expect(() => renderToString(createElement(Outlet))).toThrow(
      'Outlet: no <Router> above it — under @k8ordo/framework a layout renders children instead',
    );
  });

  it('usePathname names both places it reads the pathname from', () => {
    const Reader = () => {
      usePathname();
      return null;
    };
    expect(() => renderToString(createElement(Reader))).toThrow(
      'usePathname: no <Router> above it, and no page rendered by @k8ordo/framework around it',
    );
  });
});
