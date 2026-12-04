import { accept } from '@k8ordo/i18n/next';
import { Alert, Heading, Stack } from '@k8ordo/ui';
import type { Metadata } from 'next';

import { NotifyButton } from '../../components/notify-button';
import { documentTitle, lead, title } from '../../messages/home';

export const generateMetadata = async (): Promise<Metadata> => {
  await accept();
  return { title: documentTitle() };
};

export default function Home() {
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <Alert message={lead()} tone="success" />
      <NotifyButton />
    </Stack>
  );
}
