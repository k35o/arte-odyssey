export type News = { id: number; headline: string };

export const loadNews = async (): Promise<readonly News[]> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 10);
  });
  return [
    { id: 1, headline: 'k8ordo 4.0' },
    { id: 2, headline: 'Next.js 16.4' },
  ];
};
