'use client';

import { clsx } from 'clsx';
import type { FC, ReactNode } from 'react';

import { getMessages } from '../../../i18n/current';
import { IconButton } from '../../buttons/icon-button';
import { XIcon } from '../../icons/x';

import styles from './modal-header.module.css';

const CLOSE_SIDE = {
  left: styles.closeLeft,
  right: styles.closeRight,
} as const;

export const ModalHeader: FC<{
  titleId: string;
  title: ReactNode;
  closeSide: 'left' | 'right';
  dialogId: string;
}> = ({ titleId, title, closeSide, dialogId }) => {
  const messages = getMessages();
  return (
    <div className={styles.header}>
      <h2 className={styles.title} id={titleId}>
        {title}
      </h2>
      <div className={clsx(styles.close, CLOSE_SIDE[closeSide])}>
        {/* @types/react が command と commandfor を型に持たないので、属性に直接書かず展開で渡す */}
        <IconButton
          label={messages.close}
          tooltipDisabled
          {...{ command: 'close', commandfor: dialogId }}
        >
          <XIcon size="sm" />
        </IconButton>
      </div>
    </div>
  );
};
