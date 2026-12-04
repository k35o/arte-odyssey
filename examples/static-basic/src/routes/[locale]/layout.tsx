import type { LayoutProps } from '@k8ordo/framework';

import { locales } from '../../i18n';

// [locale] の下のページすべてのロケールを、ここで決める。ページではなく
// レイアウトに置くのは、殻（fallback.tsx）の描画で走るのがレイアウトの
// 宣言だけだから。/fr/… はこの宣言が拒み、どのページも答えない
export const params = locales.paramsSchema;

export default function LocaleLayout({ children }: LayoutProps<'/:locale'>) {
  return children;
}
