'use client';

import { useMemo } from 'react';

import { createSafeContext } from '../../../helpers/create-safe-context';
import { getMessages } from '../../../i18n/current';
import type { Option } from '../../../types/variables';
import type { ListNavigation } from '../_internal/use-list-navigation';
import { usePopoverContext } from '../popover/hooks';

type MenuContext = ListNavigation & {
  options: readonly Option[];
  selectedIndex: number;
  handleSelect: (index: number) => void;
  expanded: boolean;
};

const [MenuContextProvider, useMenuContext] = createSafeContext<MenuContext>(
  'ListBox: no <ListBox> above it',
);

export { MenuContextProvider };

export const useMenuContent = () => {
  const menu = useMenuContext();

  return useMemo(
    () => ({
      options: menu.options,
      selectedIndex: menu.selectedIndex,
      contentProps: menu.getContentProps(),
    }),
    [menu],
  );
};

export const useMenuItem = (index: number, id: string) => {
  const menu = useMenuContext();
  const { hide } = usePopoverContext();
  return useMemo(
    () => ({
      selected: menu.selectedIndex === index,
      props: {
        role: 'option' as const,
        'aria-selected': menu.selectedIndex === index,
        ...menu.getItemProps(id),
        onClick: () => {
          menu.handleSelect(index);
          hide();
        },
      },
    }),
    [id, index, menu, hide],
  );
};

export const useMenuTrigger = () => {
  const menu = useMenuContext();
  const defaultLabel = getMessages().listBoxPlaceholder;
  const valueLabel =
    menu.selectedIndex < 0
      ? defaultLabel
      : (menu.options[menu.selectedIndex]?.label ?? defaultLabel);
  return useMemo(
    () => ({ valueLabel, expanded: menu.expanded }),
    [valueLabel, menu.expanded],
  );
};
