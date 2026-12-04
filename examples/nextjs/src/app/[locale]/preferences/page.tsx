import { accept } from '@k8ordo/i18n/next';
import { StateSeed } from '@k8ordo/state';
import { Button, Heading, Stack } from '@k8ordo/ui';
import { cookies } from 'next/headers';

import { DensityToggle } from '../../../components/density-toggle';
import { VisitCounter } from '../../../components/visit-counter';
import { compact } from '../../../lib/density-actions';
import { compactOnServer, title } from '../../../messages/preferences';

export default async function PreferencesPage() {
  await accept();
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <VisitCounter />
      <StateSeed cookies={await cookies()}>
        <DensityToggle />
      </StateSeed>
      <form action={compact}>
        <Button type="submit" variant="outline">
          {compactOnServer()}
        </Button>
      </form>
    </Stack>
  );
}
