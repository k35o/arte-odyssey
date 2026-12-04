import { Heading, Stack } from '@k8ordo/ui';
import { Suspense } from 'react';

import { ConnectionStatus } from '../../../components/connection-status';
import { Greeting } from '../../../components/greeting';
import { LastKey } from '../../../components/last-key';
import { loading, title } from '../../../messages/external';

export default function ExternalPage() {
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <ConnectionStatus />
      <LastKey />
      <Suspense fallback={<p data-testid="greeting">{loading()}</p>}>
        <Greeting name="k8o" />
      </Suspense>
    </Stack>
  );
}
