import { field } from '@k8ordo/field';
// 整数の区間を受け、ほかは [...path] に回す
export const params = field.object({ id: field.integer() });

export default function FilePage({
  params: { id },
}: {
  params: { id: number };
}) {
  return <h1 data-id={id}>one file</h1>;
}
