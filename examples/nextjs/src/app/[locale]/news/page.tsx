import { accept } from '@k8ordo/i18n/next';
import { Heading, Stack } from '@k8ordo/ui';
import type { Metadata } from 'next';

import { loadNews } from '../../../lib/news';
import { count, documentTitle, title } from '../../../messages/news';

export const generateMetadata = async (): Promise<Metadata> => {
  await accept();
  return { title: documentTitle() };
};

export default async function NewsPage() {
  await accept();
  const news = await loadNews();
  return (
    <Stack direction="column" gap="lg">
      <Heading level="h1">{title()}</Heading>
      <p data-testid="news-count">{count(news.length)}</p>
      <ul data-testid="news">
        {news.map((item) => (
          <li key={item.id}>{item.headline}</li>
        ))}
      </ul>
    </Stack>
  );
}
