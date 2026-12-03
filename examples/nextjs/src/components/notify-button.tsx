'use client';

import { Button, useToast } from '@k8ordo/ui';

import { notified, notify } from '../messages/home';

export function NotifyButton() {
  const { open } = useToast();
  return (
    <Button
      onClick={() => {
        open('success', notified());
      }}
    >
      {notify()}
    </Button>
  );
}
