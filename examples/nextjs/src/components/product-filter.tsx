'use client';

import { useForm } from '@k8ordo/form';
import type { FormFields } from '@k8ordo/form';
import { useAppState } from '@k8ordo/state';
import { Button, Checkbox, FormControl, TextField } from '@k8ordo/ui';

import { inStockOnly, keyword, search, searching } from '../messages/products';
import { productsState } from '../state';
import type { productsForm } from '../state';

type Props = {
  fields: FormFields<typeof productsForm>;
};

export function ProductFilter({ fields }: Props) {
  const form = useForm(fields);
  const q = form.field('q');
  const inStock = form.field('inStock');
  const [current] = useAppState(productsState);
  return (
    <>
      <p data-testid="searching">{searching(current.q)}</p>
      <form className="flex flex-col gap-4" method="get" {...form.props}>
        <FormControl
          errorText={q.error}
          label={keyword()}
          renderInput={(props) => <TextField {...props} {...q.input} />}
          required={q.required}
        />
        <Checkbox {...inStock.input} label={inStockOnly()} />
        <Button type="submit" variant="solid">
          {search()}
        </Button>
      </form>
    </>
  );
}
