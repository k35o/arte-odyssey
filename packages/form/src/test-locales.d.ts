// このパッケージのテストが registerMessages と defineLocales に渡すロケール。
// 登録はコンパイル全体に効くので、テストごとではなく、すべてのテストの和を
// ここで 1 度だけ登録する
declare module '@k8ordo/i18n' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- augmentation needs a merge-open interface
  interface Register {
    locale: 'ja' | 'en' | 'fr';
  }
}

export {};
