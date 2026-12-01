import { PageSize } from '../components/page-size';

export default function HomePage() {
  const size: unknown = import.meta.env.VITE_PAGE_SIZE;
  return (
    <>
      <p id="server-page-size">{`${typeof size} ${String(size)}`}</p>
      <PageSize />
    </>
  );
}
