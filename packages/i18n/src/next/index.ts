export const accept = (): Promise<void> => {
  throw new Error(
    'accept: a Server Component API — a Client Component reads the locale with no call',
  );
};

export function LocaleProvider(): never {
  throw new Error(
    'LocaleProvider: a Server Component — render it from app/[locale]/layout.tsx',
  );
}
