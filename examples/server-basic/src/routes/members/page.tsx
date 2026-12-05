import { cookies } from '@k8ordo/framework/server';

// guard.ts が通したリクエストでだけ描かれる
export default function MembersPage() {
  return (
    <>
      <title>members</title>
      <h1 data-testid="title">members</h1>
      <p data-testid="member">{cookies().get('visitor') ?? '-'}</p>
    </>
  );
}
