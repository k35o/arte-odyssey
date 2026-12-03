import { field } from '@k8ordo/field';
// 区間の並びを 1 以上の整数の並びとして読む。どれか 1 つでも整数でなければ拒む
export const paramsSchema = field.object({
  path: field.list(field.integer({ min: 1 })),
});

export default function DocPage({
  params,
}: {
  params: { path: readonly number[] };
}) {
  return (
    <h1 data-total={params.path.reduce((total, part) => total + part, 0)}>
      doc
    </h1>
  );
}
