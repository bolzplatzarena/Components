import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { map, Observable, of, startWith } from 'rxjs';
import { DialogComponent } from '../dialog.component';
import { FormDialogComponent } from '../form-dialog.component';

@Component({
  selector: 'bpa-dialog-layout',
  templateUrl: './dialog-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule, TranslatePipe],
})
export class DialogLayoutComponent<T> implements OnInit {
  readonly dialog = input.required<DialogComponent<T>>();
  readonly translateKey = input.required<string>();
  /** Translation keys of the button labels. */
  readonly okayKey = input('bpa.global.okay');
  readonly cancelKey = input('bpa.global.no');

  protected valid$!: Observable<boolean>;

  // without registered Enter key a form dialog ignores Enter in its fields, other dialogs start with the OK button focused
  protected get enterHint(): boolean {
    const dialog = this.dialog();
    return dialog.submitsOnEnter || !(dialog instanceof FormDialogComponent);
  }

  ngOnInit(): void {
    const dialog = this.dialog();
    if (dialog instanceof FormDialogComponent) {
      const form = dialog.form;
      this.valid$ = form.statusChanges.pipe(
        startWith(form.valid),
        map(() => form.valid),
      );
    } else {
      this.valid$ = of(true);
    }
  }

  close(): void {
    this.dialog().close();
  }

  submit(): void | Promise<void> {
    return this.dialog().submit();
  }
}
