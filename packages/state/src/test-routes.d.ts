import type { RouteComponent, Routes } from '@k8ordo/router';

// このパッケージのテストが router の href に渡すパターン。登録はコンパイル全体に
// 効くので、テストごとの表ではなく、すべてのテストの和をここで 1 度だけ登録する
declare module '@k8ordo/router' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    routes: Routes<{
      '/products': RouteComponent;
      '/posts/:slug': RouteComponent;
    }>;
  }
}
