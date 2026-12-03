import { field } from '@k8ordo/field';
// 数字だけを受け付け、文字のまま渡す
export const paramsSchema = field.object({
  id: field.string({ pattern: '\\d+' }),
});

export default function PostPage({ params }: { params: { id: string } }) {
  return <p>page {params.id}</p>;
}
