'use client';

import { Button, Dialog } from '@k8ordo/ui';
import { useState } from 'react';

import styles from './dialog-previews.module.css';

export function DialogBasicPreview() {
  return (
    <Dialog
      renderTrigger={(trigger) => <Button {...trigger}>Open Dialog</Button>}
      title="Confirmation"
    >
      <p>Are you sure you want to proceed?</p>
    </Dialog>
  );
}

export function AlertDialogPreview() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true);
        }}
      >
        Delete Item
      </Button>
      <Dialog
        description="This action cannot be undone."
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        role="alertdialog"
        title="Delete this item?"
      >
        <div className={styles.actions}>
          <Button
            color="base"
            onClick={() => {
              setIsOpen(false);
            }}
            variant="outline"
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Delete
          </Button>
        </div>
      </Dialog>
    </>
  );
}

export function DialogBottomPreview() {
  return (
    <Dialog
      renderTrigger={(trigger) => <Button {...trigger}>Open Sheet</Button>}
      side="bottom"
      title="Share"
    >
      <p>Slides up from the bottom of the screen.</p>
    </Dialog>
  );
}

export function DialogLabelPreview() {
  return (
    <Dialog
      label="Notice"
      renderTrigger={(trigger) => <Button {...trigger}>Open Notice</Button>}
    >
      <form className={styles.body} method="dialog">
        <p>The maintenance starts at 22:00.</p>
        <div className={styles.actions}>
          <Button type="submit">OK</Button>
        </div>
      </form>
    </Dialog>
  );
}
