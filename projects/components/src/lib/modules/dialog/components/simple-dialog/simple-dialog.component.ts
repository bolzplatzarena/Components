import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DialogLayoutComponent } from '../dialog-layout/dialog-layout.component';
import { DialogComponent, DialogData } from '../dialog.component';

export interface SimpleDialogData extends DialogData {
  /** Translation keys of the button labels, e.g. for 'Delete' instead of 'Okay'. */
  okayKey?: string;
  cancelKey?: string;
}

@Component({
  templateUrl: './simple-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DialogLayoutComponent, TranslatePipe],
})
export class SimpleDialogComponent extends DialogComponent<boolean, SimpleDialogData> {
  override close(): void {
    super.close(false);
  }

  submit(): void {
    this.dialogRef.close(true);
  }
}
