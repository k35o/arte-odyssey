'use client';

import { useRef } from 'react';
import type { MouseEvent, SyntheticEvent } from 'react';

export const useDetailsState = ({
  isOpen,
  defaultOpen,
  onChange,
}: {
  isOpen: boolean | undefined;
  defaultOpen: boolean;
  onChange: ((isOpen: boolean) => void) | undefined;
}) => {
  // toggle は React が open を書いたとき（最初の描画を含む）にも後のタスクで
  // 届く。ブラウザで起きた開閉だけを知らせるため、最後に届いた状態と比べる
  const lastRef = useRef(defaultOpen);

  return {
    detailsProps: {
      // 非制御のときに渡すのは最初の open だけで、値が変わらないので React は
      // 二度と書かない。そのあとの開閉は <details> が持つ
      open: isOpen ?? defaultOpen,
      onToggle: (event: SyntheticEvent<HTMLDetailsElement>) => {
        const next = event.currentTarget.open;
        const known = isOpen ?? lastRef.current;
        lastRef.current = next;
        if (next !== known) {
          onChange?.(next);
        }
      },
    },
    // ブラウザに開け閉めさせると、親が isOpen を変えなくても開いてしまう
    summaryOnClick:
      isOpen === undefined
        ? undefined
        : (event: MouseEvent<HTMLElement>) => {
            event.preventDefault();
            onChange?.(!isOpen);
          },
  };
};
