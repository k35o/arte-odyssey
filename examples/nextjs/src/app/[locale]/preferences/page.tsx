import { accept } from '@k8ordo/i18n/next';
import { Button, Heading, Stack } from '@k8ordo/ui';
import { cookies } from 'next/headers';

import { DensityToggle } from '../../../components/density-toggle';
import { VisitCounter } from '../../../components/visit-counter';
import { compact } from '../../../lib/density-actions';
import { compactOnServer, title } from '../../../messages/preferences';
import { densityState } from '../../../state';

export default async function PreferencesPage() {
  const store = await cookies();
  await accept();
  const initialCookie = densityState.parseCookies({
    get: (name) => store.get(name)?.value,
  });
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <VisitCounter />
      <DensityToggle initialCookie={initialCookie} />
      <form action={compact}>
        <Button type="submit" variant="outline">
          {compactOnServer()}
        </Button>
      </form>
    </Stack>
  );
}
