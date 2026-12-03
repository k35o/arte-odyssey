import { formFields } from '@k8ordo/form/server';
import { Heading, Stack } from '@k8ordo/ui';

import { ContactForm } from '../../components/contact-form';
import { contactSchema } from '../../lib/contact-schema';
import { title } from '../../messages/contact';

export default function ContactPage() {
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <ContactForm fields={formFields(contactSchema)} />
    </Stack>
  );
}
