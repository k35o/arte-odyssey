'use client';

import { useMemo } from 'react';

import { createSafeContext } from '../../../helpers';
import type { ListNavigation } from '../_internal';

type MenuContext = ListNavigation & {
  // サブメニューの項目から選択したときも、ネスト元をたどってメニュー全体を
  // 閉じられるよう、直近の popover ではなくルートの close を配る。
  closeRoot: () => void;
};

// ContextMenu は DropdownMenu の Content・Item・SubMenu をそのまま使う
export const [MenuContextProvider, useMenuContext] =
  createSafeContext<MenuContext>(
    'DropdownMenu, ContextMenu: no <DropdownMenu.Root> or <ContextMenu.Root> above it',
  );

export const useMenuContent = () => {
  const menu = useMenuContext();

  return useMemo(
    () => ({
      contentProps: menu.getContentProps(),
    }),
    [menu],
  );
};

export const useMenuItem = ({
  onAction,
  id,
}: {
  onAction: (() => void) | undefined;
  id: string;
}) => {
  const menu = useMenuContext();
  return useMemo(
    () => ({
      role: 'menuitem' as const,
      ...menu.getItemProps(id),
      onClick: () => {
        onAction?.();
        menu.closeRoot();
      },
    }),
    [id, menu, onAction],
  );
};
