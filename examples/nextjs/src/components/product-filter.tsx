'use client';

import { useForm } from '@k8ordo/form';
import type { FormFields } from '@k8ordo/form';
import { useAppState } from '@k8ordo/state';
import type { ValuesOf } from '@k8ordo/state';
import { Button, Checkbox, FormControl, TextField } from '@k8ordo/ui';

import { inStockOnly, keyword, search, searching } from '../messages/products';
import { productsState } from '../state';
import type { productsSchema } from '../state';

type Props = {
  fields: FormFields<typeof productsSchema>;
  initialUrl: ValuesOf<typeof productsState.url>;
};

export function ProductFilter({ fields, initialUrl }: Props) {
  const form = useForm(fields);
  const q = form.field('q');
  const inStock = form.field('inStock');
  const [current] = useAppState(productsState, { initialUrl });
  return (
    <>
      <p data-testid="searching">{searching(current.q)}</p>
      {/* Link で URL が変わっても入力は作り直されないので、URL の値ごとに作り直す */}
      <form
        className="flex flex-col gap-4"
        key={productsState.href('', current)}
        method="get"
        {...form.props}
      >
        <FormControl
          errorText={q.error}
          label={keyword()}
          renderInput={(props) => (
            <TextField {...props} {...q.input} defaultValue={current.q} />
          )}
          required={q.required}
        />
        <Checkbox
          {...inStock.input}
          defaultChecked={current.inStock}
          label={inStockOnly()}
        />
        <Button type="submit" variant="solid">
          {search()}
        </Button>
      </form>
    </>
  );
}
