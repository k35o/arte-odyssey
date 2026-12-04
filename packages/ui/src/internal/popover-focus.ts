'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

// roving tabindex の項目（tabindex="-1"）は除外する。
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

const moveFocusInto = (popover: HTMLElement) => {
  if (popover.contains(document.activeElement)) {
    return;
  }
  // React は autoFocus を属性として描かず、ブラウザの popover の focusing steps
  // にも渡らないので、中身が最初に受け取る要素はデータ属性で名指す（Calendar は
  // 選択日）
  const first =
    popover.querySelector<HTMLElement>('[data-autofocus]') ??
    popover.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
  if (first) {
    first.focus();
  } else {
    popover.tabIndex = -1;
    popover.focus();
  }
};

export const usePopoverFocus = (
  popoverRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
  enabled: boolean,
): void => {
  // 描いたその commit で開いた popover（defaultOpen）の toggle も受けるよう、
  // commit と同時に付ける
  useLayoutEffect(() => {
    const popover = popoverRef.current;
    if (!enabled || !popover) {
      return undefined;
    }
    let previous: Element | null = null;
    const handleToggle = (event: ToggleEvent) => {
      // 開いてすぐ閉じたときは、1 つにまとまった toggle が届く
      if (event.oldState === event.newState) {
        return;
      }
      if (event.newState === 'open') {
        previous = document.activeElement;
        moveFocusInto(popover);
        return;
      }
      // 閉じた popover の中のフォーカスを、Chromium は body へ落とし、Firefox と
      // WebKit は隠れた要素に残す。Escape で閉じると、ブラウザは開く前にフォーカス
      // があった要素へ戻す。クリックでボタンにフォーカスを移さない WebKit では、
      // それはトリガーではない
      const active = document.activeElement;
      if (
        active === null ||
        active === document.body ||
        active === previous ||
        popover.contains(active)
      ) {
        triggerRef.current?.focus();
      }
      previous = null;
    };
    popover.addEventListener('toggle', handleToggle);
    return () => {
      popover.removeEventListener('toggle', handleToggle);
    };
  }, [popoverRef, triggerRef, enabled]);
};
