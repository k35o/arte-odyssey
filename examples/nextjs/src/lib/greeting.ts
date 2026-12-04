import { defineResource } from '@k8ordo/effects';

export const greetingPath = (name: string): string =>
  `/api/greeting?${new URLSearchParams({ name }).toString()}`;

const greetingOf = (body: unknown): string => {
  if (
    typeof body === 'object' &&
    body !== null &&
    'greeting' in body &&
    typeof body.greeting === 'string'
  ) {
    return body.greeting;
  }
  throw new TypeError('/api/greeting answered without a greeting');
};

export const greeting = defineResource({
  load: async (name: string) => {
    const response = await fetch(greetingPath(name));
    return greetingOf(await response.json());
  },
});
