import { field } from '@k8ordo/field';

// year を文字で読み直し slug を要るのは、ページの宣言が隣の paths.ts の受け取る
// year に関わらないことを確かめるため
export const paramsSchema = field.object({
  slug: field.string({ required: true }),
  year: field.string(),
});

export default function EntryPage({
  params,
}: {
  readonly params: { readonly year: string; readonly slug: string };
}) {
  return (
    <p>
      {params.slug} in {params.year}
    </p>
  );
}
