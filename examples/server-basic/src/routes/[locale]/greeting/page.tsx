import type { PageProps } from '@k8ordo/framework';

import { GreetForm } from '../../../components/greet-form';

// [locale] はフレームワークが src/i18n.ts の locales で読むので、/en/greeting
// と /ja/greeting だけに答える。受理したロケールは、このページの描画にも、
// このページに送られた Server Action にも効く

export default function GreetingPage({
  params: { locale },
}: PageProps<'/:locale/greeting'>) {
  return (
    <>
      <h1 data-testid="title">greeting ({locale})</h1>
      <GreetForm />
    </>
  );
}
