import { useId } from 'react';
import type { ReactNode } from 'react';

import { getMessages } from '../../i18n/current';

export const useRequiredName = (
  labelledby: string | undefined,
  required: boolean,
): { labelledby: string | undefined; wording: ReactNode } => {
  const id = useId();
  if (!required || labelledby === undefined) {
    return { labelledby, wording: null };
  }
  return {
    labelledby: `${labelledby} ${id}`,
    wording: (
      <span hidden id={id}>
        {getMessages().required}
      </span>
    ),
  };
};
