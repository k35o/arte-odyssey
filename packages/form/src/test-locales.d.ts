// このパッケージのテストが registerMessages と defineLocales に渡すロケール。
// 登録はコンパイル全体に効くので、テストごとではなく、すべてのテストの和を
// ここで 1 度だけ登録する
declare module '@k8ordo/i18n' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    locale: 'ja' | 'en' | 'fr';
  }
}

// oxlint-disable-next-line unicorn/require-module-specifiers -- モジュールでない .d.ts の declare module は拡張でなく置き換えになり、i18n の型が消える
export {};
