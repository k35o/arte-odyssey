'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { FormDefinition } from './rules/define-form';
import type { UseFormReturn } from './use-form';

/**
 * Ask the server about one field while the person is still filling the form.
 *
 * Uniqueness is the case HTML cannot help with at all: only the server knows
 * whether a name is taken. The check runs on blur rather than on every
 * keystroke, and its answer is applied with `setCustomValidity`, so it joins
 * the same message path as every built-in check instead of opening a second
 * one.
 */
export type AsyncCheck = {
  /** Attach to the input this check guards. */
  props: { onBlur: () => void; ref: (node: HTMLInputElement | null) => void };
  /** True while an answer is outstanding, for disabling submit. */
  isChecking: boolean;
};

export const useAsyncCheck = (
  check: (value: string) => Promise<string | undefined>,
  revalidate: UseFormReturn<FormDefinition>['revalidate'],
): AsyncCheck => {
  const control = useRef<HTMLInputElement | null>(null);
  const latest = useRef(0);
  // The value the newest answer was about: leaving the field while it still
  // holds that value has nothing new to ask.
  const answered = useRef<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(
    () => () => {
      // A pending answer must not land on an unmounted input.
      latest.current += 1;
    },
    [],
  );

  const run = useCallback(() => {
    const node = control.current;
    if (node === null || node.value === answered.current) {
      return;
    }
    // Whatever was in flight is about an older value now.
    latest.current += 1;
    if (node.value === '') {
      // An emptied field no longer holds the value a previous answer was
      // about; without this, "taken" would outlive the value it described.
      // The blur is still bubbling, so the form's own pass reads the cleared
      // validity.
      answered.current = null;
      node.setCustomValidity('');
      return;
    }
    const ticket = latest.current;
    const issuedFor = node.value;
    setIsChecking(true);

    void (async () => {
      try {
        const message = await check(issuedFor);
        // Answers can arrive out of order; only the newest one counts — and
        // only while the field still holds the value it was issued for.
        if (ticket !== latest.current) {
          return;
        }
        const { current } = control;
        if (current === null || current.value !== issuedFor) {
          return;
        }
        answered.current = issuedFor;
        current.setCustomValidity(message ?? '');
        revalidate(current);
      } catch (error) {
        // 失敗した問い合わせはどちらの判定も付けない（送信はサーバーが確かめる）。
        // 誰も待っていないので、投げられたものは捕まえられなかったエラーと同じく報告する。
        // `.catch(reportError)` ではなく、この関数の中で呼ぶ。WebKit は報告の出どころを
        // 呼び出し履歴とエラー自身の位置から決め、どちらも無いと中身を隠して
        // "Script error." にする。反応ジョブから直に呼ぶと履歴にスクリプトが無く、
        // 位置を持たないエラー（通信の失敗や、GC で位置を手放したエラー）が隠される。
        // `(e) => reportError(e)` も、strict mode の末尾呼び出しで矢印関数のフレームが
        // 消えるので同じことになる
        reportError(error);
      } finally {
        if (ticket === latest.current) {
          setIsChecking(false);
        }
      }
    })();
  }, [check, revalidate]);

  const ref = useCallback((node: HTMLInputElement | null) => {
    control.current = node;
  }, []);

  return { props: { onBlur: run, ref }, isChecking };
};
