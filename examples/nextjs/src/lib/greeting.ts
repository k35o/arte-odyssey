import { defineResource } from '@k8ordo/external';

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
    const query = new URLSearchParams({ name }).toString();
    const response = await fetch(`/api/greeting?${query}`);
    return greetingOf(await response.json());
  },
});
