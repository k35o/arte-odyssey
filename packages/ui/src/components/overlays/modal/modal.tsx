'use client';

import { clsx } from 'clsx';
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react';
import type { FC, PropsWithChildren, Ref } from 'react';

import type { ModalSide } from '../../../types/variables';
import { ToastLayer } from '../../feedback/toast/provider';
import { mergeRefs } from './../../../helpers/merge-refs';

import highContrast from '../../_internal/high-contrast.module.css';
import styles from './modal.module.css';

export type ModalTriggerProps = {
  command: 'show-modal';
  commandfor: string;
};

const SIDE = {
  center: styles.center,
  bottom: styles.bottom,
  right: styles.right,
  left: styles.left,
} as const;

export const Modal: FC<
  PropsWithChildren<{
    ref?: Ref<HTMLDialogElement> | undefined;
    id?: string | undefined;
    side?: ModalSide;
    role?: 'dialog' | 'alertdialog' | undefined;
    defaultOpen?: boolean | undefined;
    isOpen?: boolean | undefined;
    onChange?: ((isOpen: boolean) => void) | undefined;
    label?: string | undefined;
    'aria-labelledby'?: string | undefined;
    'aria-describedby'?: string | undefined;
  }>
> = ({
  ref,
  id,
  side = 'center',
  role,
  defaultOpen,
  isOpen,
  onChange,
  label,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mergedRef = useMemo(() => mergeRefs(dialogRef, ref), [ref]);
  const [dialogOpen, setDialogOpen] = useState(defaultOpen ?? false);
  const open = isOpen ?? dialogOpen;
  const reportClose = useEffectEvent(() => {
    setDialogOpen(false);
    onChange?.(false);
  });
  const reportOpen = useEffectEvent(() => {
    if (dialogOpen) return;
    setDialogOpen(true);
    onChange?.(true);
  });

  // 閉じるのは後始末に任せる。依存が変わったときも、Activity で隠れて effect が
  // 外れたときも、showModal した <dialog> が文書を inert にしたまま残らない。
  // close のイベントは後のタスクで届き、後始末で閉じたのか利用者が閉じたのかを
  // 区別できないので、閉じるその場で届く beforetoggle を開いている間だけ聞く
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || dialog === null) {
      return undefined;
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    const handleBeforeToggle = (event: ToggleEvent) => {
      if (event.newState === 'closed') {
        reportClose();
      }
    };
    dialog.addEventListener('beforetoggle', handleBeforeToggle);
    return () => {
      dialog.removeEventListener('beforetoggle', handleBeforeToggle);
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [open]);

  // ref の showModal() や起動ボタンの command で開かれたときに、非制御の state を
  // 開いた側へそろえる。自分の effect が開いたときは state がもう開いているので
  // 知らせない。閉じた側は beforetoggle で受ける
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || isOpen !== undefined) return undefined;

    const observer = new MutationObserver(() => {
      if (dialog.open) {
        reportOpen();
      }
    });
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    return () => {
      observer.disconnect();
    };
  }, [isOpen]);

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- onClick は枠外(backdrop)クリックで閉じるためのもの。キーボード等価操作はネイティブ modal dialog の Escape が担う
    <dialog
      aria-describedby={ariaDescribedBy}
      aria-label={label}
      aria-labelledby={ariaLabelledBy}
      className={clsx(styles.root, highContrast.edge, SIDE[side])}
      id={id}
      onClick={(e) => {
        if (e.target === e.currentTarget && dialogRef.current) {
          dialogRef.current.close();
        }
      }}
      ref={mergedRef}
      role={role === 'alertdialog' ? role : undefined}
    >
      <ToastLayer portalRef={dialogRef} position="absolute">
        {children}
      </ToastLayer>
    </dialog>
  );
};
