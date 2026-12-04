'use client';

import { Pagination } from '@k8ordo/ui';
import { useState } from 'react';

export function PaginationPreview() {
  const [page, setPage] = useState(1);
  return <Pagination changeAction={setPage} totalPages={10} value={page} />;
}

export function PaginationDisabledPreview() {
  return <Pagination defaultValue={3} disabled totalPages={10} />;
}
