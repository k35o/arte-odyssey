import { field } from '@k8ordo/field';
// 整数の区間を受け、ほかは [...path] に回す
export const paramsSchema = field.object({ id: field.integer() });

export default function FilePage({ params }: { params: { id: number } }) {
  return <h1 data-id={params.id}>one file</h1>;
}
