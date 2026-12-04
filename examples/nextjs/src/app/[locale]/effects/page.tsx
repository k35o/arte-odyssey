import { Heading, Stack } from '@k8ordo/ui';
import { Suspense } from 'react';
import { preload } from 'react-dom';

import { ConnectionStatus } from '../../../components/connection-status';
import { Greeting } from '../../../components/greeting';
import { LastKey } from '../../../components/last-key';
import { greetingPath } from '../../../lib/greeting';
import { loading, title } from '../../../messages/effects';

const GREETED = 'k8o';

export default function EffectsPage() {
  preload(greetingPath(GREETED), { as: 'fetch', crossOrigin: 'anonymous' });
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <ConnectionStatus />
      <LastKey />
      <Suspense fallback={<p data-testid="greeting">{loading()}</p>}>
        <Greeting name={GREETED} />
      </Suspense>
    </Stack>
  );
}
