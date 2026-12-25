import { Directive, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface DialogData {
  translateKey: string;
}

@Directive()
export abstract class DialogComponent<R, D extends DialogData = DialogData> {
  protected registerEnterKey = false;
  protected registerEscKey = true;

  protected readonly dialogRef = inject<MatDialogRef<unknown, R>>(MatDialogRef);
  readonly data = inject<D>(MAT_DIALOG_DATA);

  /** Whether Enter submits the dialog from anywhere, not only while the OK button has the focus. */
  get submitsOnEnter(): boolean {
    return this.registerEnterKey;
  }

  /** Whether Escape closes the dialog. */
  get closesOnEsc(): boolean {
    return this.registerEscKey;
  }

  constructor() {
    const subscription = this.dialogRef.keydownEvents().subscribe(event => {
      if (this.registerEscKey && event.key === 'Escape') {
        this.close();
      }
      if (this.registerEnterKey && event.key === 'Enter') {
        void this.submit();
      }
    });
    this.dialogRef.afterClosed().subscribe(() => {
      subscription.unsubscribe();
    });
  }

  close(value?: R | undefined): void {
    this.dialogRef.close(value);
  }

  abstract submit(): void | Promise<void>;
}
