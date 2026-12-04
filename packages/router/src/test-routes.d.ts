import type { RouteComponent, Routes } from './define-routes';

// このパッケージのテストが名指すパターン。登録はコンパイル全体に効くので、
// テストごとの表ではなく、すべてのテストの和をここで 1 度だけ登録する
declare module './register' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    routes: Routes<{
      '/': RouteComponent;
      '/about': RouteComponent;
      '/tall': RouteComponent;
      '/slow': RouteComponent;
      '/:slug': RouteComponent;
      '/products': RouteComponent;
      '/products/:id': RouteComponent;
      '/posts/:id': RouteComponent;
      '/files/:path+': RouteComponent;
      '/area/fine': RouteComponent;
      '/area/slow': RouteComponent;
      '/area/boom': RouteComponent;
      '/area/inner/fine': RouteComponent;
      '/area/inner/about': RouteComponent;
      '/pages': RouteComponent;
      '/pages/about': RouteComponent;
      '/pages/later': RouteComponent;
      '/:locale': RouteComponent;
      '/:locale/about': RouteComponent;
      '/:locale/ui': RouteComponent;
      '/:locale/products': RouteComponent;
      '/:locale/products/:id': RouteComponent;
      '/:locale/files/:path+': RouteComponent;
    }>;
  }
}
