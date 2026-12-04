import { Alert, Heading, Stack } from '@k8ordo/ui';

import { NotifyButton } from '../components/notify-button';
import { lead, title } from '../messages/home';

export default function Home() {
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <Alert message={lead()} tone="success" />
      <NotifyButton />
    </Stack>
  );
}
