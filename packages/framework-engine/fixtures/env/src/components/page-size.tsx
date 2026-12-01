'use client';

export function PageSize() {
  const size: unknown = import.meta.env.VITE_PAGE_SIZE;
  return <p id="client-page-size">{`${typeof size} ${String(size)}`}</p>;
}
